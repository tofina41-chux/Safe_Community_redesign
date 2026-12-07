import { useState } from 'react';
import {
  Search,
  Plus,
  Images,
  Image,
  MoreHorizontal,
  FolderOpen,
  CalendarDays,
} from 'lucide-react';

const albums = [
  {
    id: 1,
    title: 'Community Outreach',
    category: 'Community',
    images: 24,
    updated: '28 Nov 2026',
    color: 'blue',
  },
  {
    id: 2,
    title: 'Youth Empowerment',
    category: 'Programmes',
    images: 18,
    updated: '24 Nov 2026',
    color: 'green',
  },
  {
    id: 3,
    title: 'Community Events',
    category: 'Events',
    images: 32,
    updated: '20 Nov 2026',
    color: 'coral',
  },
  {
    id: 4,
    title: 'Training & Workshops',
    category: 'Programmes',
    images: 16,
    updated: '17 Nov 2026',
    color: 'purple',
  },
  {
    id: 5,
    title: 'Our Team',
    category: 'Organisation',
    images: 12,
    updated: '12 Nov 2026',
    color: 'blue',
  },
  {
    id: 6,
    title: 'Project Activities',
    category: 'Community',
    images: 27,
    updated: '08 Nov 2026',
    color: 'green',
  },
];

export default function GalleryAdmin() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filteredAlbums = albums.filter((album) => {
    const matchesSearch = album.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || album.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">CONTENT MANAGEMENT</p>
          <h1>Gallery</h1>
          <p>
            Organise and manage photo albums showcasing your
            organisation's work and community impact.
          </p>
        </div>

        <button className="admin-primary-button" type="button">
          <Plus size={18} />
          Create Album
        </button>
      </div>

      <div className="admin-stats-grid gallery-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon blue">
              <Images size={19} />
            </span>
          </div>
          <h2 className="admin-stat-value">12</h2>
          <p className="admin-stat-label">Total Albums</p>
          <span className="admin-stat-note">Illustrative data</span>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon green">
              <Image size={19} />
            </span>
          </div>
          <h2 className="admin-stat-value">186</h2>
          <p className="admin-stat-label">Total Photos</p>
          <span className="admin-stat-note">Across all albums</span>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon coral">
              <FolderOpen size={19} />
            </span>
          </div>
          <h2 className="admin-stat-value">08</h2>
          <p className="admin-stat-label">Published Albums</p>
          <span className="admin-stat-note">Visible on website</span>
        </div>
      </div>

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
            <option value="Community">Community</option>
            <option value="Programmes">Programmes</option>
            <option value="Events">Events</option>
            <option value="Organisation">Organisation</option>
          </select>
        </div>

        {filteredAlbums.length > 0 ? (
          <div className="gallery-album-grid">
            {filteredAlbums.map((album) => (
              <article className="gallery-album-card" key={album.id}>
                <div className={`gallery-album-cover ${album.color}`}>
                  <Images size={38} strokeWidth={1.4} />
                  <span className="gallery-photo-count">
                    <Image size={12} />
                    {album.images} photos
                  </span>
                  <button
                    className="gallery-album-menu"
                    type="button"
                    aria-label={`More options for ${album.title}`}
                  >
                    <MoreHorizontal size={19} />
                  </button>
                </div>

                <div className="gallery-album-info">
                  <div>
                    <span className="gallery-category">
                      {album.category}
                    </span>
                    <h3>{album.title}</h3>
                  </div>

                  <div className="gallery-album-date">
                    <CalendarDays size={13} />
                    Updated {album.updated}
                  </div>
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
    </div>
  );
}