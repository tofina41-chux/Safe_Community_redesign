
import { useMemo, useRef, useState } from 'react';
import {
  Search,
  Plus,
  Images,
  Image,
  MoreHorizontal,
  FolderOpen,
  CalendarDays,
  X,
  Upload,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';

const initialAlbums = [
  {
    id: 1,
    title: 'Community Outreach',
    category: 'Community',
    description: 'Photos documenting our community outreach activities.',
    images: [],
    updated: '28 Nov 2026',
    color: 'blue',
    published: true,
  },
  {
    id: 2,
    title: 'Youth Empowerment',
    category: 'Programmes',
    description: 'Youth empowerment initiatives and activities.',
    images: [],
    updated: '24 Nov 2026',
    color: 'green',
    published: true,
  },
  {
    id: 3,
    title: 'Community Events',
    category: 'Events',
    description: 'Highlights from our community events.',
    images: [],
    updated: '20 Nov 2026',
    color: 'coral',
    published: true,
  },
  {
    id: 4,
    title: 'Training & Workshops',
    category: 'Programmes',
    description: 'Training sessions and educational workshops.',
    images: [],
    updated: '17 Nov 2026',
    color: 'purple',
    published: true,
  },
  {
    id: 5,
    title: 'Our Team',
    category: 'Organisation',
    description: 'Our team, leadership and organisational activities.',
    images: [],
    updated: '12 Nov 2026',
    color: 'blue',
    published: false,
  },
  {
    id: 6,
    title: 'Project Activities',
    category: 'Community',
    description: 'Images from ongoing community projects.',
    images: [],
    updated: '08 Nov 2026',
    color: 'green',
    published: false,
  },
];

const categories = [
  'Community',
  'Programmes',
  'Events',
  'Organisation',
];

const colors = ['blue', 'green', 'coral', 'purple'];

const today = () =>
  new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

export default function GalleryAdmin() {
  const [albums, setAlbums] = useState(initialAlbums);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [modal, setModal] = useState(null);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const [editingAlbum, setEditingAlbum] = useState(null);
  const [notification, setNotification] = useState('');

  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    title: '',
    category: 'Community',
    description: '',
  });

  const filteredAlbums = useMemo(() => {
    return albums.filter((album) => {
      const matchesSearch =
        album.title.toLowerCase().includes(search.toLowerCase()) ||
        album.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === 'All' || album.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [albums, search, category]);

  const totalPhotos = albums.reduce(
    (total, album) => total + album.images.length,
    0
  );

  const publishedAlbums = albums.filter(
    (album) => album.published
  ).length;

  const showNotification = (message) => {
    setNotification(message);
    window.setTimeout(() => setNotification(''), 3000);
  };

  const openCreateModal = () => {
    setEditingAlbum(null);
    setForm({
      title: '',
      category: 'Community',
      description: '',
    });
    setModal('form');
    setMenuId(null);
  };

  const openEditModal = (album) => {
    setEditingAlbum(album);
    setForm({
      title: album.title,
      category: album.category,
      description: album.description || '',
    });
    setModal('form');
    setMenuId(null);
  };

  const saveAlbum = (event) => {
    event.preventDefault();

    if (!form.title.trim()) return;

    if (editingAlbum) {
      setAlbums((previous) =>
        previous.map((album) =>
          album.id === editingAlbum.id
            ? {
                ...album,
                ...form,
                updated: today(),
              }
            : album
        )
      );

      if (selectedAlbum?.id === editingAlbum.id) {
        setSelectedAlbum({
          ...editingAlbum,
          ...form,
          updated: today(),
        });
      }

      showNotification('Album updated successfully.');
    } else {
      const newAlbum = {
        id: Date.now(),
        ...form,
        images: [],
        updated: today(),
        color: colors[albums.length % colors.length],
        published: false,
      };

      setAlbums((previous) => [newAlbum, ...previous]);
      showNotification('Album created successfully.');
    }

    setModal(null);
    setEditingAlbum(null);
  };

  const deleteAlbum = (album) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${album.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setAlbums((previous) =>
      previous.filter((item) => item.id !== album.id)
    );

    if (selectedAlbum?.id === album.id) {
      setSelectedAlbum(null);
    }

    setMenuId(null);
    showNotification('Album deleted.');
  };

  const togglePublished = (album) => {
    setAlbums((previous) =>
      previous.map((item) =>
        item.id === album.id
          ? { ...item, published: !item.published }
          : item
      )
    );

    if (selectedAlbum?.id === album.id) {
      setSelectedAlbum({
        ...album,
        published: !album.published,
      });
    }

    setMenuId(null);
    showNotification(
      album.published
        ? 'Album unpublished.'
        : 'Album marked as published.'
    );
  };

  const openAlbum = (album) => {
    setSelectedAlbum(album);
    setMenuId(null);
  };

  const handlePhotoUpload = (event) => {
    const files = Array.from(event.target.files || []);

    if (!selectedAlbum || !files.length) return;

    const validFiles = files.filter((file) =>
      file.type.startsWith('image/')
    );

    if (!validFiles.length) {
      showNotification('Please select valid image files.');
      return;
    }

    const readers = validFiles.map(
      (file) =>
        new Promise((resolve) => {
          const reader = new FileReader();

          reader.onload = () => {
            resolve({
              id: `${Date.now()}-${Math.random()}`,
              name: file.name,
              src: reader.result,
            });
          };

          reader.onerror = () => resolve(null);
          reader.readAsDataURL(file);
        })
    );

    Promise.all(readers).then((results) => {
      const newPhotos = results.filter(Boolean);

      setAlbums((previous) =>
        previous.map((album) =>
          album.id === selectedAlbum.id
            ? {
                ...album,
                images: [...album.images, ...newPhotos],
                updated: today(),
              }
            : album
        )
      );

      setSelectedAlbum((previous) => ({
        ...previous,
        images: [...previous.images, ...newPhotos],
        updated: today(),
      }));

      showNotification(
        `${newPhotos.length} photo(s) added successfully.`
      );
    });

    event.target.value = '';
  };

  const deletePhoto = (photoId) => {
    if (!window.confirm('Remove this photo from the album?')) return;

    setAlbums((previous) =>
      previous.map((album) =>
        album.id === selectedAlbum.id
          ? {
              ...album,
              images: album.images.filter(
                (photo) => photo.id !== photoId
              ),
              updated: today(),
            }
          : album
      )
    );

    setSelectedAlbum((previous) => ({
      ...previous,
      images: previous.images.filter(
        (photo) => photo.id !== photoId
      ),
      updated: today(),
    }));

    showNotification('Photo removed.');
  };

  return (
    <div className="admin-page">

      {notification && (
        <div className="gallery-notification" role="status">
          <CheckCircle2 size={18} />
          {notification}
          <button
            type="button"
            onClick={() => setNotification('')}
            aria-label="Dismiss notification"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* ALBUM DETAILS VIEW */}
      {selectedAlbum ? (
        <div>
          <div className="admin-page-heading">
            <div>
              <button
                className="gallery-back-button"
                onClick={() => setSelectedAlbum(null)}
                type="button"
              >
                <ArrowLeft size={16} /> Back to Gallery
              </button>

              <p className="admin-eyebrow">GALLERY / ALBUM</p>
              <h1>{selectedAlbum.title}</h1>
              <p>{selectedAlbum.description}</p>
            </div>

            <button
              className="admin-primary-button"
              type="button"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={18} /> Add Photos
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={handlePhotoUpload}
          />

          <section className="admin-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>Album Photos</h2>
                <p>
                  {selectedAlbum.images.length} photos in this collection.
                </p>
              </div>

              <span className="gallery-status">
                {selectedAlbum.published ? 'Published' : 'Draft'}
              </span>
            </div>

            {selectedAlbum.images.length > 0 ? (
              <div className="gallery-photo-grid">
                {selectedAlbum.images.map((photo) => (
                  <div className="gallery-photo-card" key={photo.id}>
                    <img src={photo.src} alt={photo.name} />
                    <div className="gallery-photo-actions">
                      <span title={photo.name}>{photo.name}</span>
                      <button
                        type="button"
                        onClick={() => deletePhoto(photo.id)}
                        aria-label={`Delete ${photo.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="media-empty-state">
                <Images size={36} />
                <strong>No photos yet</strong>
                <span>Start building this album by uploading photos.</span>
                <button
                  type="button"
                  className="admin-primary-button"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Plus size={17} /> Upload Photos
                </button>
              </div>
            )}
          </section>
        </div>
      ) : (
        <>
          {/* PAGE HEADER */}
          <div className="admin-page-heading">
            <div>
              <p className="admin-eyebrow">CONTENT MANAGEMENT</p>
              <h1>Gallery</h1>
              <p>
                Organise and manage photo albums showcasing your
                organisation's work and community impact.
              </p>
            </div>

            <button
              className="admin-primary-button"
              type="button"
              onClick={openCreateModal}
            >
              <Plus size={18} />
              Create Album
            </button>
          </div>

          {/* STATISTICS */}
          <div className="admin-stats-grid gallery-stats-grid">
            <div className="admin-stat-card">
              <div className="admin-stat-top">
                <span className="admin-stat-icon blue">
                  <Images size={19} />
                </span>
              </div>
              <h2 className="admin-stat-value">{albums.length}</h2>
              <p className="admin-stat-label">Total Albums</p>
              <span className="admin-stat-note">Current collections</span>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-top">
                <span className="admin-stat-icon green">
                  <Image size={19} />
                </span>
              </div>
              <h2 className="admin-stat-value">{totalPhotos}</h2>
              <p className="admin-stat-label">Total Photos</p>
              <span className="admin-stat-note">Uploaded photos</span>
            </div>

            <div className="admin-stat-card">
              <div className="admin-stat-top">
                <span className="admin-stat-icon coral">
                  <FolderOpen size={19} />
                </span>
              </div>
              <h2 className="admin-stat-value">{publishedAlbums}</h2>
              <p className="admin-stat-label">Published Albums</p>
              <span className="admin-stat-note">Marked as published</span>
            </div>
          </div>

          {/* ALBUMS */}
          <section className="admin-panel gallery-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>Photo Albums</h2>
                <p>Browse and manage your gallery collections.</p>
              </div>

              <span className="gallery-album-count">
                {filteredAlbums.length} albums
              </span>
            </div>

            <div className="gallery-toolbar">
              <div className="gallery-search">
                <Search size={17} />
                <input
                  type="text"
                  placeholder="Search albums..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="All">All Categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            {filteredAlbums.length > 0 ? (
              <div className="gallery-album-grid">
                {filteredAlbums.map((album) => (
                  <article className="gallery-album-card" key={album.id}>
                    <button
                      className={`gallery-album-cover ${album.color}`}
                      type="button"
                      onClick={() => openAlbum(album)}
                      aria-label={`Open ${album.title}`}
                    >
                      {album.images[0] ? (
                        <img
                          src={album.images[0].src}
                          alt={album.title}
                        />
                      ) : (
                        <Images size={38} strokeWidth={1.4} />
                      )}

                      <span className="gallery-photo-count">
                        <Image size={12} />
                        {album.images.length} photos
                      </span>
                    </button>

                    <div className="gallery-album-info">
                      <div className="gallery-album-title-row">
                        <div>
                          <span className="gallery-category">
                            {album.category}
                          </span>
                          <h3>{album.title}</h3>
                        </div>

                        <div className="gallery-menu-wrapper">
                          <button
                            className="gallery-album-menu"
                            type="button"
                            onClick={() =>
                              setMenuId(
                                menuId === album.id ? null : album.id
                              )
                            }
                            aria-label={`More options for ${album.title}`}
                          >
                            <MoreHorizontal size={19} />
                          </button>

                          {menuId === album.id && (
                            <div className="gallery-dropdown">
                              <button
                                type="button"
                                onClick={() => openAlbum(album)}
                              >
                                <Eye size={15} /> View Album
                              </button>

                              <button
                                type="button"
                                onClick={() => openEditModal(album)}
                              >
                                <Pencil size={15} /> Edit Album
                              </button>

                              <button
                                type="button"
                                onClick={() => togglePublished(album)}
                              >
                                {album.published
                                  ? <EyeOff size={15} />
                                  : <Eye size={15} />}
                                {album.published ? 'Unpublish' : 'Publish'}
                              </button>

                              <button
                                type="button"
                                className="danger"
                                onClick={() => deleteAlbum(album)}
                              >
                                <Trash2 size={15} /> Delete Album
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="gallery-album-date">
                        <CalendarDays size={13} />
                        Updated {album.updated}
                      </div>

                      <span className={`gallery-status ${album.published ? 'published' : 'draft'}`}>
                        {album.published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="media-empty-state">
                <FolderOpen size={34} />
                <strong>No albums found</strong>
                <span>Try another search term or category.</span>
              </div>
            )}
          </section>
        </>
      )}

      {/* CREATE / EDIT ALBUM MODAL */}
      {modal === 'form' && (
        <div
          className="gallery-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setModal(null);
          }}
        >
          <div
            className="gallery-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
          >
            <div className="gallery-modal-heading">
              <div>
                <h2 id="gallery-modal-title">
                  {editingAlbum ? 'Edit Album' : 'Create New Album'}
                </h2>
                <p>
                  {editingAlbum
                    ? 'Update your album information.'
                    : 'Create a collection for your organisation’s photos.'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModal(null)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveAlbum}>
              <label>
                Album Title *
                <input
                  type="text"
                  placeholder="e.g. Community Outreach 2026"
                  value={form.title}
                  onChange={(event) =>
                    setForm({ ...form, title: event.target.value })
                  }
                  required
                />
              </label>

              <label>
                Category *
                <select
                  value={form.category}
                  onChange={(event) =>
                    setForm({ ...form, category: event.target.value })
                  }
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </label>

              <label>
                Description
                <textarea
                  rows="4"
                  placeholder="Describe what this album showcases..."
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                />
              </label>

              <div className="gallery-modal-actions">
                <button
                  type="button"
                  className="gallery-cancel-button"
                  onClick={() => setModal(null)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="admin-primary-button"
                >
                  <CheckCircle2 size={17} />
                  {editingAlbum ? 'Save Changes' : 'Create Album'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
