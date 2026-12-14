
import { supabase } from './supabase.js';

const STAGING_BUCKET = 'sc-kenya-staging';
const PUBLIC_BUCKET = 'sc-kenya-public';
const MAX_FILE_SIZE = 50 * 1024 * 1024;

const ALLOWED_FILE_TYPES = [
  'image/',
  'video/',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

function validateFile(file) {
  if (!file) {
    throw new Error('Please select a file.');
  }

  const supported = ALLOWED_FILE_TYPES.some((type) =>
    type.endsWith('/')
      ? file.type.startsWith(type)
      : file.type === type
  );

  if (!supported) {
    throw new Error('Unsupported file type.');
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error('File size cannot exceed 50 MB.');
  }
}

function createSafeFileName(name) {
  return name
    .normalize('NFKD')
    .replace(/[^\w.-]/g, '-')
    .replace(/-+/g, '-')
    .toLowerCase();
}

function getMediaType(mimeType) {
  if (mimeType.startsWith('image/')) return 'image';
  if (mimeType.startsWith('video/')) return 'video';
  return 'document';
}

/**
 * Upload a file to private staging storage
 * and create its media_assets database record.
 */
export async function uploadMedia(file, user, metadata = {}) {
  if (!user?.id) {
    throw new Error('You must be signed in to upload media.');
  }

  validateFile(file);

  const safeName = createSafeFileName(file.name);
  const uniqueName = `${crypto.randomUUID()}-${safeName}`;
  const storagePath = `${user.id}/${uniqueName}`;

  const { error: uploadError } = await supabase.storage
    .from(STAGING_BUCKET)
    .upload(storagePath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) {
    throw new Error(uploadError.message || 'File upload failed.');
  }

  const mediaRecord = {
    file_name: uniqueName,
    original_name: file.name,
    storage_bucket: STAGING_BUCKET,
    storage_path: storagePath,
    mime_type: file.type,
    file_size: file.size,
    media_type: getMediaType(file.type),
    visibility: 'private',
    uploaded_by: user.id,
    alt_text: metadata.altText?.trim() || null,
    caption: metadata.caption?.trim() || null,
  };

  const { data, error: insertError } = await supabase
    .from('media_assets')
    .insert(mediaRecord)
    .select()
    .single();

  if (insertError) {
    await supabase.storage
      .from(STAGING_BUCKET)
      .remove([storagePath]);

    throw new Error(
      insertError.message || 'Could not save media information.'
    );
  }

  return data;
}

/**
 * Retrieve media records visible to the current staff member.
 */
export async function getMediaItems() {
  const { data, error } = await supabase
    .from('media_assets')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message || 'Unable to load media files.');
  }

  return data ?? [];
}

/**
 * Generate a URL for displaying a media file.
 * Public files use public URLs.
 * Private files use temporary signed URLs.
 */
export async function getMediaUrl(media, expiresIn = 3600) {
  if (!media?.storage_bucket || !media?.storage_path) {
    throw new Error('Invalid media record.');
  }

  if (media.storage_bucket === PUBLIC_BUCKET) {
    const { data } = supabase.storage
      .from(PUBLIC_BUCKET)
      .getPublicUrl(media.storage_path);

    return data.publicUrl;
  }

  const { data, error } = await supabase.storage
    .from(media.storage_bucket)
    .createSignedUrl(media.storage_path, expiresIn);

  if (error) {
    throw new Error(error.message || 'Unable to access this media file.');
  }

  return data.signedUrl;
}


/**
 * Retrieve a publicly published media asset by ID.
 * Only assets in the public bucket with public visibility are returned.
 */
export async function getPublicMediaById(mediaId) {
  if (!mediaId) return null;

  const { data: media, error } = await supabase
    .from('media_assets')
    .select(`
      id,
      storage_bucket,
      storage_path,
      mime_type,
      media_type,
      alt_text,
      caption,
      visibility
    `)
    .eq('id', mediaId)
    .eq('visibility', 'public')
    .eq('storage_bucket', PUBLIC_BUCKET)
    .maybeSingle();

  if (error) {
    throw new Error(
      error.message || 'Unable to retrieve published media.'
    );
  }

  if (!media) return null;

  const { data } = supabase.storage
    .from(PUBLIC_BUCKET)
    .getPublicUrl(media.storage_path);

  return {
    ...media,
    public_url: data.publicUrl,
  };
}


/**
 * Retrieve all publicly published images and videos for the website gallery.
 * Private and staged media are never returned.
 */
export async function getPublicGalleryMedia() {
  const { data: mediaItems, error } = await supabase
    .from('media_assets')
    .select(`
      id,
      file_name,
      storage_bucket,
      storage_path,
      mime_type,
      media_type,
      alt_text,
      caption,
      visibility,
      created_at
    `)
    .eq('visibility', 'public')
    .eq('storage_bucket', PUBLIC_BUCKET)
    .in('media_type', ['image', 'video'])
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(
      error.message || 'Unable to load published gallery media.'
    );
  }

  return (mediaItems ?? []).map((media) => {
    const { data } = supabase.storage
      .from(PUBLIC_BUCKET)
      .getPublicUrl(media.storage_path);

    return {
      ...media,
      public_url: data.publicUrl,
    };
  });
}

/**
 * Publish a private media file.
 * Restricted to editors and administrators.
 */
export async function publishMedia(media, role) {
  const canPublish = [
    'super_admin',
    'admin',
    'editor',
  ].includes(role);

  if (!canPublish) {
    throw new Error('You do not have permission to publish media.');
  }

  if (!media?.id || media.visibility === 'public') {
    throw new Error('This media file is already public or invalid.');
  }

  const { data: file, error: downloadError } = await supabase.storage
    .from(media.storage_bucket)
    .download(media.storage_path);

  if (downloadError) {
    throw new Error(downloadError.message || 'Could not retrieve staged file.');
  }

  const publicPath = `${media.uploaded_by || 'organisation'}/${crypto.randomUUID()}-${media.file_name}`;

  const { error: uploadError } = await supabase.storage
    .from(PUBLIC_BUCKET)
    .upload(publicPath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: media.mime_type || undefined,
    });

  if (uploadError) {
    throw new Error(uploadError.message || 'Could not publish media.');
  }

  const { data, error: updateError } = await supabase
    .from('media_assets')
    .update({
      storage_bucket: PUBLIC_BUCKET,
      storage_path: publicPath,
      visibility: 'public',
    })
    .eq('id', media.id)
    .select()
    .single();

  if (updateError) {
    await supabase.storage
      .from(PUBLIC_BUCKET)
      .remove([publicPath]);

    throw new Error(updateError.message || 'Could not update media record.');
  }

  // Remove the original private copy after the database update succeeds.
  await supabase.storage
    .from(media.storage_bucket)
    .remove([media.storage_path]);

  return data;
}

/**
 * Delete a media record and its associated Storage object.
 * Only editors and administrators may delete media.
 */

export async function deleteMedia(media, role) {
  const canDelete = [
    'super_admin',
    'admin',
    'editor',
  ].includes(role);

  if (!canDelete) {
    throw new Error('You do not have permission to delete media.');
  }

  if (!media?.id || !media.storage_bucket || !media.storage_path) {
    throw new Error('Invalid media record.');
  }

  const { data: references, error: referenceError } = await supabase
    .from('news_posts')
    .select('id')
    .eq('featured_image_id', media.id)
    .limit(1);

  if (referenceError) {
    throw new Error(
      `Could not check whether this media is in use: ${referenceError.message}`
    );
  }

  if (references?.length) {
    throw new Error(
      'This file is being used as a news article featured image. Remove or replace that image in the article before deleting this file.'
    );
  }

  const { error: storageError } = await supabase.storage
    .from(media.storage_bucket)
    .remove([media.storage_path]);

  if (storageError) {
    throw new Error(
      `Could not remove the Storage file: ${storageError.message}`
    );
  }

  const { error: recordError } = await supabase
    .from('media_assets')
    .delete()
    .eq('id', media.id);

  if (recordError) {
    throw new Error(
      `The Storage file was removed, but its database record could not be deleted: ${recordError.message}`
    );
  }

  return true;
}

