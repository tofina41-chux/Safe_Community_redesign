
import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Underline from '@tiptap/extension-underline';
import Placeholder from '@tiptap/extension-placeholder';

import {
  ArrowLeft,
  Save,
  Send,
  ImagePlus,
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  Undo,
  Redo,
  X,
  LoaderCircle,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';

import { useAuth } from '../../context/AuthContext.jsx';

import {
  getNewsArticle,
  createNewsArticle,
  updateNewsArticle,
  submitNewsArticleForReview,
  publishNewsArticle,
} from '../../services/newsService.js';

import {
  getMediaItems,
  getMediaUrl,
  uploadMedia,
  publishMedia,
} from '../../services/mediaService.js';

function createSlug(value) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const EDITORIAL_ROLES = ['super_admin', 'admin', 'editor'];

function ToolbarButton({ onClick, active, disabled, title, children }) {
  return (
    <button
      type="button"
      className={`news-editor-tool ${active ? 'active' : ''}`}
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
    >
      {children}
    </button>
  );
}

function EditorToolbar({ editor }) {
  if (!editor) return null;

  const addLink = () => {
    const previousUrl = editor.getAttributes('link').href || '';
    const url = window.prompt('Enter the link URL:', previousUrl);

    if (url === null) return;

    if (!url.trim()) {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    let safeUrl = url.trim();

    if (!/^https?:\/\//i.test(safeUrl)) {
      safeUrl = `https://${safeUrl}`;
    }

    try {
      const parsed = new URL(safeUrl);

      if (!['http:', 'https:'].includes(parsed.protocol)) {
        throw new Error('Unsupported link protocol.');
      }

      editor
        .chain()
        .focus()
        .extendMarkRange('link')
        .setLink({ href: parsed.href, target: '_blank' })
        .run();
    } catch {
      window.alert('Please enter a valid web address.');
    }
  };

  return (
    <div className="news-editor-toolbar">
      <ToolbarButton
        title="Bold"
        active={editor.isActive('bold')}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold size={17} />
      </ToolbarButton>

      <ToolbarButton
        title="Italic"
        active={editor.isActive('italic')}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic size={17} />
      </ToolbarButton>

      <ToolbarButton
        title="Underline"
        active={editor.isActive('underline')}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      >
        <UnderlineIcon size={17} />
      </ToolbarButton>

      <span className="news-editor-divider" />

      <ToolbarButton
        title="Heading 1"
        active={editor.isActive('heading', { level: 1 })}
        onClick={() =>
          editor.chain().focus().toggleHeading({ level: 1 }).run()
        }
      >
        <Heading1 size={18} />
      </ToolbarButton>

      <ToolbarButton
        title="Heading 2"
        active={editor.isActive('heading', { level: 2 })}
        onClick={() =>
          editor.chain().focus().toggleHeading({ level: 2 }).run()
        }
      >
        <Heading2 size={18} />
      </ToolbarButton>

      <span className="news-editor-divider" />

      <ToolbarButton
        title="Bullet list"
        active={editor.isActive('bulletList')}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <List size={18} />
      </ToolbarButton>

      <ToolbarButton
        title="Numbered list"
        active={editor.isActive('orderedList')}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered size={18} />
      </ToolbarButton>

      <ToolbarButton
        title="Blockquote"
        active={editor.isActive('blockquote')}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
      >
        <Quote size={17} />
      </ToolbarButton>

      <span className="news-editor-divider" />

      <ToolbarButton title="Add link" onClick={addLink}>
        <LinkIcon size={17} />
      </ToolbarButton>

      <ToolbarButton
        title="Undo"
        disabled={!editor.can().undo()}
        onClick={() => editor.chain().focus().undo().run()}
      >
        <Undo size={17} />
      </ToolbarButton>

      <ToolbarButton
        title="Redo"
        disabled={!editor.can().redo()}
        onClick={() => editor.chain().focus().redo().run()}
      >
        <Redo size={17} />
      </ToolbarButton>
    </div>
  );
}

export default function NewsEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, role } = useAuth();

  const isEditing = Boolean(id);
  const canPublishMedia = EDITORIAL_ROLES.includes(role);

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [featuredImage, setFeaturedImage] = useState(null);

  const [mediaItems, setMediaItems] = useState([]);
  const [mediaLoading, setMediaLoading] = useState(false);
  const [showMediaPicker, setShowMediaPicker] = useState(false);
  const [mediaPurpose, setMediaPurpose] = useState('featured');

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({
        openOnClick: false,
        autolink: true,
        HTMLAttributes: {
          rel: 'noopener noreferrer',
          target: '_blank',
        },
      }),
      Image.configure({
        inline: false,
        allowBase64: false,
        HTMLAttributes: {
          class: 'article-inline-image',
        },
      }),
      Placeholder.configure({
        placeholder: 'Start writing your story...',
      }),
    ],
    content: '',
    editorProps: {
      attributes: {
        class: 'news-rich-text-content',
        'aria-label': 'Article content',
      },
    },
  });

  useEffect(() => {
    if (!isEditing || !editor) {
      if (!isEditing) setLoading(false);
      return;
    }

    let active = true;

    async function loadArticle() {
      try {
        setError('');

        const article = await getNewsArticle(id);

        if (!active) return;

        setTitle(article.title || '');
        setSlug(article.slug || '');
        setExcerpt(article.excerpt || '');
        setSlugManuallyEdited(true);

        editor.commands.setContent(article.body || '');

        if (article.featured_image_id) {
          const records = await getMediaItems();

          if (!active) return;

          const image = records.find(
            (item) => item.id === article.featured_image_id
          );

          if (image) {
            const url = await getMediaUrl(image);

            if (active) {
              setFeaturedImage({ ...image, url });
            }
          }
        }
      } catch (loadError) {
        if (active) {
          setError(loadError.message || 'Unable to load this article.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadArticle();

    return () => {
      active = false;
    };
  }, [id, isEditing, editor]);

  const loadPublicMedia = useCallback(async () => {
    setMediaLoading(true);
    setError('');

    try {
      const records = await getMediaItems();

      const publicImages = records.filter(
        (item) =>
          item.media_type === 'image' &&
          item.visibility === 'public' &&
          item.storage_bucket === 'sc-kenya-public'
      );

      const withUrls = await Promise.all(
        publicImages.map(async (item) => {
          try {
            const url = await getMediaUrl(item);
            return { ...item, url };
          } catch {
            return null;
          }
        })
      );

      setMediaItems(withUrls.filter(Boolean));
    } catch (mediaError) {
      setError(mediaError.message || 'Unable to load published images.');
    } finally {
      setMediaLoading(false);
    }
  }, []);

  const openMediaPicker = async (purpose) => {
    setMediaPurpose(purpose);
    setShowMediaPicker(true);
    await loadPublicMedia();
  };

  const selectMedia = (media) => {
    if (mediaPurpose === 'featured') {
      setFeaturedImage(media);
    } else if (editor) {
      editor
        .chain()
        .focus()
        .setImage({
          src: media.url,
          alt: media.alt_text || media.original_name || '',
          title: media.caption || '',
        })
        .run();
    }

    setShowMediaPicker(false);
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];

    event.target.value = '';

    if (!file) return;

    if (!canPublishMedia) {
      setError(
        'Your image upload will need editor approval before it can be used publicly. Ask an editor to upload and publish it through the Media Library first.'
      );
      return;
    }

    try {
      setError('');
      setSuccess('Uploading and publishing image...');

      const uploaded = await uploadMedia(file, user);
      const published = await publishMedia(uploaded, role);
      const url = await getMediaUrl(published);

      const media = { ...published, url };

      if (mediaPurpose === 'featured') {
        setFeaturedImage(media);
      } else {
        editor
          ?.chain()
          .focus()
          .setImage({
            src: url,
            alt: media.alt_text || media.original_name || '',
          })
          .run();
      }

      setSuccess('Image uploaded and published successfully.');

      await loadPublicMedia();
    } catch (uploadError) {
      setError(uploadError.message || 'Image upload failed.');
      setSuccess('');
    }
  };

  const handleTitleChange = (value) => {
    setTitle(value);

    if (!slugManuallyEdited) {
      setSlug(createSlug(value));
    }
  };

  const validateForm = () => {
    if (!title.trim()) return 'Please enter an article title.';
    if (!slug.trim()) return 'Please enter a URL slug.';
    if (!editor?.getText().trim()) return 'Please write the article content.';

    return '';
  };

  const saveArticle = async (action = 'draft') => {
    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    if (!user?.id) {
      setError('Your session has expired. Please sign in again.');
      return;
    }

    if (!['draft', 'review', 'publish'].includes(action)) {
      setError('Invalid publishing action.');
      return;
    }

    if (action === 'publish' && !canPublishMedia) {
      setError('You do not have permission to publish articles.');
      return;
    }

    setSaving(true);
    setError('');
    setSuccess('');

    const articleData = {
      title: title.trim(),
      slug: slug.trim(),
      excerpt: excerpt.trim(),
      body: editor.getHTML(),
      featured_image_id: featuredImage?.id || null,
    };

    try {
      let savedArticle;

      if (isEditing) {
        savedArticle = await updateNewsArticle(id, articleData);
      } else {
        savedArticle = await createNewsArticle(articleData);
      }

      if (action === 'review') {
        savedArticle = await submitNewsArticleForReview(savedArticle.id);
      } else if (action === 'publish') {
        savedArticle = await publishNewsArticle(savedArticle.id);
      }

      const messages = {
        draft: 'Article saved as a draft.',
        review: 'Article submitted for review successfully.',
        publish: 'Article published successfully!',
      };

      setSuccess(messages[action]);

      if (savedArticle?.id) {
        window.setTimeout(() => {
          navigate('/admin/news');
        }, 1200);
      }
    } catch (saveError) {
      setError(saveError.message || 'Unable to save this article.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-page">
        <div className="news-editor-loading">
          <LoaderCircle size={24} />
          Loading article...
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page news-editor-page">
      <div className="admin-page-heading">
        <div>
          <button
            type="button"
            className="news-back-button"
            onClick={() => navigate('/admin/news')}
          >
            <ArrowLeft size={17} />
            Back to News
          </button>

          <p className="admin-eyebrow">CONTENT MANAGEMENT</p>

          <h1>{isEditing ? 'Edit Article' : 'Create Article'}</h1>

          <p>
            Write, format and prepare stories for Safe Community Kenya.
          </p>
        </div>

        <div className="news-editor-header-actions">
          <button
            type="button"
            className="admin-secondary-button"
            onClick={() => saveArticle('draft')}
            disabled={saving}
          >
            <Save size={17} />
            Save Draft
          </button>

          <button
            type="button"
            className="admin-primary-button"
            onClick={() =>
              saveArticle(canPublishMedia ? 'publish' : 'review')
            }
            disabled={saving}
          >
            {canPublishMedia ? (
              <CheckCircle size={17} />
            ) : (
              <Send size={17} />
            )}

            {canPublishMedia ? 'Publish Article' : 'Submit for Review'}
          </button>
        </div>
      </div>

      {error && (
        <div className="news-editor-feedback error" role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>

          <button type="button" onClick={() => setError('')}>
            <X size={16} />
          </button>
        </div>
      )}

      {success && (
        <div className="news-editor-feedback success" role="status">
          <CheckCircle size={18} />
          <span>{success}</span>
        </div>
      )}

      <div className="news-editor-layout">
        <main className="admin-panel news-editor-main">
          <div className="news-editor-field">
            <label htmlFor="article-title">Article title *</label>

            <input
              id="article-title"
              type="text"
              value={title}
              onChange={(event) => handleTitleChange(event.target.value)}
              placeholder="Enter your article title"
              maxLength={180}
            />
          </div>

          <div className="news-editor-field">
            <label htmlFor="article-slug">URL slug *</label>

            <input
              id="article-slug"
              type="text"
              value={slug}
              onChange={(event) => {
                setSlug(createSlug(event.target.value));
                setSlugManuallyEdited(true);
              }}
              placeholder="article-url-slug"
            />

            <small>
              Website address: /news/{slug || 'your-article-slug'}
            </small>
          </div>

          <div className="news-editor-field">
            <label htmlFor="article-excerpt">Article excerpt</label>

            <textarea
              id="article-excerpt"
              value={excerpt}
              onChange={(event) => setExcerpt(event.target.value)}
              placeholder="Write a short summary of this article..."
              rows={3}
              maxLength={350}
            />

            <small>{excerpt.length}/350 characters</small>
          </div>

          <div className="news-editor-field">
            <div className="news-editor-body-heading">
              <label>Article content *</label>

              <button
                type="button"
                className="news-insert-image-button"
                onClick={() => openMediaPicker('inline')}
              >
                <ImagePlus size={17} />
                Insert Image
              </button>
            </div>

            <EditorToolbar editor={editor} />

            <EditorContent editor={editor} />
          </div>
        </main>

        <aside className="news-editor-sidebar">
          <section className="admin-panel">
            <h3>Featured Image</h3>

            <p className="news-sidebar-description">
              Choose the main image displayed with your article.
            </p>

            {featuredImage ? (
              <div className="news-featured-preview">
                <img
                  src={featuredImage.url}
                  alt={featuredImage.alt_text || 'Featured image'}
                />

                <button
                  type="button"
                  onClick={() => setFeaturedImage(null)}
                  aria-label="Remove featured image"
                >
                  <X size={17} />
                </button>
              </div>
            ) : (
              <div className="news-featured-empty">
                <ImagePlus size={30} />
                <span>No featured image selected</span>
              </div>
            )}

            <button
              type="button"
              className="admin-secondary-button news-select-image-button"
              onClick={() => openMediaPicker('featured')}
            >
              <ImagePlus size={17} />
              Choose from Media Library
            </button>

            {canPublishMedia && (
              <label className="news-upload-image-button">
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImageUpload}
                />

                <UploadIcon />
                Upload and Publish Image
              </label>
            )}

            <small className="news-sidebar-note">
              Only publicly published images can be used in public articles.
            </small>
          </section>

          <section className="admin-panel news-editor-publishing">
            <h3>Publishing</h3>

            <p className="news-sidebar-description">
              {canPublishMedia
                ? 'Save your work as a draft or publish it when it is ready.'
                : 'Save your work as a draft or send it to the editorial team for review.'}
            </p>

            <div className="news-workflow-status">
              <span className="news-status-dot" />
              {isEditing ? 'Editing existing article' : 'New article'}
            </div>

            <button
              type="button"
              className="admin-primary-button news-sidebar-submit"
              onClick={() =>
                saveArticle(canPublishMedia ? 'publish' : 'review')
              }
              disabled={saving}
            >
              {canPublishMedia ? (
                <CheckCircle size={17} />
              ) : (
                <Send size={17} />
              )}

              {canPublishMedia ? 'Publish Article' : 'Submit for Review'}
            </button>
          </section>
        </aside>
      </div>

      {showMediaPicker && (
        <div
          className="news-media-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowMediaPicker(false);
            }
          }}
        >
          <section
            className="news-media-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="media-picker-title"
          >
            <div className="news-media-modal-heading">
              <div>
                <h2 id="media-picker-title">
                  Choose{' '}
                  {mediaPurpose === 'featured'
                    ? 'Featured Image'
                    : 'Inline Image'}
                </h2>

                <p>
                  Select an image already published to the public library.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowMediaPicker(false)}
                aria-label="Close media picker"
              >
                <X size={20} />
              </button>
            </div>

            {mediaLoading ? (
              <div className="news-media-modal-empty">
                <LoaderCircle size={24} />
                Loading images...
              </div>
            ) : mediaItems.length ? (
              <div className="news-media-picker-grid">
                {mediaItems.map((media) => (
                  <button
                    type="button"
                    className="news-media-picker-item"
                    key={media.id}
                    onClick={() => selectMedia(media)}
                  >
                    <img
                      src={media.url}
                      alt={media.alt_text || media.original_name || ''}
                    />

                    <span>
                      {media.original_name || media.file_name}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="news-media-modal-empty">
                <ImagePlus size={28} />

                <strong>No published images available</strong>

                <span>
                  Upload an image in Media Library and ask an editor to publish
                  it.
                </span>
              </div>
            )}
          </section>
        </div>
      )}

      {saving && (
        <div className="news-editor-saving-indicator">
          <LoaderCircle size={17} />
          Saving article...
        </div>
      )}
    </div>
  );
}

function UploadIcon() {
  return <ImagePlus size={17} />;
}
