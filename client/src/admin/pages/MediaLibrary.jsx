
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Upload,
  Search,
  Images,
  Image,
  Video,
  HardDrive,
  Grid3X3,
  List,
  FolderOpen,
  FileImage,
  Film,
  FileText,
  Trash2,
  Globe,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  X,
} from 'lucide-react';

import { useAuth } from '../../context/AuthContext.jsx';
import {
  uploadMedia,
  getMediaItems,
  getMediaUrl,
  publishMedia,
  deleteMedia,
} from '../../services/mediaService.js';

const ACCEPTED_FILES = [
  'image/*',
  'video/*',
  '.pdf',
  '.doc',
  '.docx',
].join(',');

function formatFileSize(bytes = 0) {
  if (!bytes) return '0 B';

  const units = ['B', 'KB', 'MB', 'GB'];
  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  );

  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

function formatDate(date) {
  if (!date) return '—';

  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));
}

function getType(item) {
  if (item.media_type === 'image') return 'Image';
  if (item.media_type === 'video') return 'Video';
  return 'Document';
}

function getDisplayName(item) {
  return item.original_name || item.file_name || 'Untitled file';
}

function MediaPreview({ item, url }) {
  const type = getType(item);

  if (type === 'Image' && url) {
    return (
      <img
        src={url}
        alt={item.alt_text || getDisplayName(item)}
        className="media-image-preview"
        loading="lazy"
      />
    );
  }

  if (type === 'Video' && url) {
    return (
      <video
        src={url}
        className="media-video-preview"
        controls
        preload="metadata"
      />
    );
  }

  return type === 'Document'
    ? <FileText size={42} />
    : type === 'Video'
      ? <Film size={42} />
      : <FileImage size={42} />;
}

export default function MediaLibrary() {
  const { user, role } = useAuth();
  const fileInputRef = useRef(null);

  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [view, setView] = useState('grid');

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [processingId, setProcessingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const canUpload = role !== 'viewer';
  const canManage = [
    'super_admin',
    'admin',
    'editor',
  ].includes(role);

  const loadMedia = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const records = await getMediaItems();

      const mediaWithUrls = await Promise.all(
        records.map(async (item) => {
          try {
            const url = await getMediaUrl(item);
            return { ...item, url };
          } catch (urlError) {
            console.warn(
              `Preview unavailable for ${item.file_name}:`,
              urlError.message
            );

            return { ...item, url: null };
          }
        })
      );

      setItems(mediaWithUrls);
    } catch (loadError) {
      setError(loadError.message || 'Unable to load the media library.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMedia();
  }, [loadMedia]);

  const handleUpload = async (event) => {
    const files = Array.from(event.target.files || []);

    if (!files.length) return;

    if (!user?.id) {
      setError('Your session could not be verified. Please sign in again.');
      return;
    }

    setUploading(true);
    setError('');
    setSuccess('');

    let uploadedCount = 0;
    const failedFiles = [];

    try {
      for (const file of files) {
        try {
          await uploadMedia(file, user);
          uploadedCount += 1;
        } catch (uploadError) {
          failedFiles.push(
            `${file.name}: ${uploadError.message}`
          );
        }
      }

      await loadMedia();

      if (uploadedCount > 0) {
        setSuccess(
          `${uploadedCount} file${uploadedCount === 1 ? '' : 's'} uploaded successfully.`
        );
      }

      if (failedFiles.length) {
        setError(failedFiles.join('\n'));
      }
    } finally {
      setUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handlePublish = async (item) => {
    const confirmed = window.confirm(
      `Publish "${getDisplayName(item)}" so it can be accessed publicly?`
    );

    if (!confirmed) return;

    setProcessingId(item.id);
    setError('');
    setSuccess('');

    try {
      await publishMedia(item, role);
      setSuccess(`${getDisplayName(item)} is now public.`);
      await loadMedia();
    } catch (publishError) {
      setError(publishError.message || 'Could not publish this file.');
    } finally {
      setProcessingId(null);
    }
  };

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      `Permanently delete "${getDisplayName(item)}"? This cannot be undone.`
    );

    if (!confirmed) return;

    setProcessingId(item.id);
    setError('');
    setSuccess('');

    try {
      await deleteMedia(item, role);
      setItems((current) =>
        current.filter((media) => media.id !== item.id)
      );
      setSuccess(`${getDisplayName(item)} was deleted.`);
    } catch (deleteError) {
      setError(deleteError.message || 'Could not delete this file.');
    } finally {
      setProcessingId(null);
    }
  };

  const filteredMedia = items.filter((item) => {
    const name = getDisplayName(item).toLowerCase();
    const fileName = (item.file_name || '').toLowerCase();
    const query = search.toLowerCase();

    const matchesSearch =
      name.includes(query) || fileName.includes(query);

    const matchesFilter =
      filter === 'All' || getType(item) === filter;

    return matchesSearch && matchesFilter;
  });

  const totalStorage = items.reduce(
    (total, item) => total + Number(item.file_size || 0),
    0
  );

  const imageCount = items.filter(
    (item) => item.media_type === 'image'
  ).length;

  const videoCount = items.filter(
    (item) => item.media_type === 'video'
  ).length;

  const handleRefresh = () => {
    setSuccess('');
    loadMedia();
  };

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">CONTENT MANAGEMENT</p>
          <h1>Media Library</h1>
          <p>
            Upload, organise and manage your organisation's images and videos.
          </p>
        </div>

        <div className="media-heading-actions">
          <button
            className="admin-secondary-button"
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            aria-label="Refresh media library"
          >
            <RefreshCw size={17} />
          </button>

          {canUpload && (
            <>
              <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPTED_FILES}
                multiple
                hidden
                onChange={handleUpload}
              />

              <button
                className="admin-primary-button"
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
              >
                <Upload size={18} />
                {uploading ? 'Uploading...' : 'Upload Media'}
              </button>
            </>
          )}
        </div>
      </div>

      {error && (
        <div className="media-feedback media-feedback-error" role="alert">
          <AlertCircle size={19} />
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError('')}
            aria-label="Dismiss error"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {success && (
        <div className="media-feedback media-feedback-success" role="status">
          <CheckCircle size={19} />
          <span>{success}</span>
          <button
            type="button"
            onClick={() => setSuccess('')}
            aria-label="Dismiss success message"
          >
            <X size={17} />
          </button>
        </div>
      )}

      <div className="admin-stat-grid media-stat-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-icon blue">
            <Images size={21} />
          </div>
          <div>
            <span>Total Media</span>
            <strong>{items.length}</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon green">
            <Image size={21} />
          </div>
          <div>
            <span>Images</span>
            <strong>{imageCount}</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon orange">
            <Video size={21} />
          </div>
          <div>
            <span>Videos</span>
            <strong>{videoCount}</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon purple">
            <HardDrive size={21} />
          </div>
          <div>
            <span>Storage Used</span>
            <strong>{formatFileSize(totalStorage)}</strong>
          </div>
        </div>
      </div>

      <section className="admin-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>All Media</h2>
            <p>Browse and manage your uploaded files.</p>
          </div>

          <div className="media-view-toggle">
            <button
              type="button"
              className={view === 'grid' ? 'active' : ''}
              onClick={() => setView('grid')}
              aria-label="Grid view"
            >
              <Grid3X3 size={18} />
            </button>

            <button
              type="button"
              className={view === 'list' ? 'active' : ''}
              onClick={() => setView('list')}
              aria-label="List view"
            >
              <List size={18} />
            </button>
          </div>
        </div>

        <div className="admin-toolbar">
          <div className="admin-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search media files..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="admin-filter">
            <FolderOpen size={17} />
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              <option value="All">All media</option>
              <option value="Image">Images</option>
              <option value="Video">Videos</option>
              <option value="Document">Documents</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="media-empty-state">
            <RefreshCw size={28} className="media-loading-icon" />
            <strong>Loading media library...</strong>
            <span>Fetching your files from Supabase.</span>
          </div>
        ) : filteredMedia.length > 0 ? (
          view === 'grid' ? (
            <div className="media-grid">
              {filteredMedia.map((item) => (
                <article className="media-card" key={item.id}>
                  <div className={`media-preview ${getType(item).toLowerCase()}`}>
                    <MediaPreview item={item} url={item.url} />

                    <span className="media-type-label">
                      {getType(item)}
                    </span>
                  </div>

                  <div className="media-card-details">
                    <div>
                      <strong title={getDisplayName(item)}>
                        {getDisplayName(item)}
                      </strong>
                      <span>{item.file_name}</span>
                    </div>
                  </div>

                  <div className="media-card-meta">
                    <span>{formatFileSize(item.file_size)}</span>
                    <span>{formatDate(item.created_at)}</span>
                  </div>

                  <div className="media-card-actions">
                    <span className={`media-visibility ${item.visibility}`}>
                      {item.visibility === 'public' ? 'Public' : 'Private'}
                    </span>

                    {canManage && item.visibility !== 'public' && (
                      <button
                        type="button"
                        onClick={() => handlePublish(item)}
                        disabled={processingId === item.id}
                        title="Publish media"
                      >
                        <Globe size={16} />
                        Publish
                      </button>
                    )}

                    {canManage && (
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        disabled={processingId === item.id}
                        title="Delete media"
                        className="media-delete-action"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>File</th>
                    <th>Type</th>
                    <th>Visibility</th>
                    <th>Size</th>
                    <th>Date added</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredMedia.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="media-list-name">
                          {item.media_type === 'image' ? (
                            <FileImage size={19} />
                          ) : item.media_type === 'video' ? (
                            <Film size={19} />
                          ) : (
                            <FileText size={19} />
                          )}
                          <strong>{getDisplayName(item)}</strong>
                        </div>
                      </td>
                      <td>{getType(item)}</td>
                      <td>{item.visibility || 'private'}</td>
                      <td>{formatFileSize(item.file_size)}</td>
                      <td>{formatDate(item.created_at)}</td>
                      <td>
                        <div className="media-row-actions">
                          {canManage && item.visibility !== 'public' && (
                            <button
                              type="button"
                              onClick={() => handlePublish(item)}
                              disabled={processingId === item.id}
                              title="Publish media"
                            >
                              <Globe size={17} />
                            </button>
                          )}

                          {canManage && (
                            <button
                              type="button"
                              onClick={() => handleDelete(item)}
                              disabled={processingId === item.id}
                              title="Delete media"
                            >
                              <Trash2 size={17} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : (
          <div className="media-empty-state">
            <Images size={30} />
            <strong>
              {items.length === 0 ? 'Your media library is empty' : 'No media found'}
            </strong>
            <span>
              {items.length === 0
                ? 'Upload your first image, video or document to get started.'
                : 'Try another search or change the media filter.'}
            </span>
          </div>
        )}

        <div className="admin-table-footer">
          Showing {filteredMedia.length} of {items.length} files
        </div>
      </section>
    </div>
  );
}
