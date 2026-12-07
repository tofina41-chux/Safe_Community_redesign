
import { useState } from 'react';
import {
  Upload,
  Search,
  Images,
  Image,
  Video,
  HardDrive,
  Grid3X3,
  List,
  MoreHorizontal,
  FolderOpen,
  FileImage,
  Film,
} from 'lucide-react';

const mediaItems = [
  {
    id: 1,
    name: 'Community Outreach',
    filename: 'community-outreach.jpg',
    type: 'Image',
    size: '2.4 MB',
    date: '28 Nov 2026',
  },
  {
    id: 2,
    name: 'Youth Skills Programme',
    filename: 'youth-skills.jpg',
    type: 'Image',
    size: '1.8 MB',
    date: '25 Nov 2026',
  },
  {
    id: 3,
    name: 'Community Activities',
    filename: 'community-activities.mp4',
    type: 'Video',
    size: '18.6 MB',
    date: '22 Nov 2026',
  },
  {
    id: 4,
    name: 'Training Session',
    filename: 'training-session.jpg',
    type: 'Image',
    size: '3.1 MB',
    date: '20 Nov 2026',
  },
  {
    id: 5,
    name: 'Organisation Event',
    filename: 'organisation-event.jpg',
    type: 'Image',
    size: '2.7 MB',
    date: '18 Nov 2026',
  },
  {
    id: 6,
    name: 'Project Highlights',
    filename: 'project-highlights.mp4',
    type: 'Video',
    size: '24.2 MB',
    date: '15 Nov 2026',
  },
];

export default function MediaLibrary() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [view, setView] = useState('grid');

  const filteredMedia = mediaItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.filename.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === 'All' || item.type === filter;

    return matchesSearch && matchesFilter;
  });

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

        <button className="admin-primary-button" type="button">
          <Upload size={18} />
          Upload Media
        </button>
      </div>

      <div className="admin-stat-grid media-stat-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-icon blue">
            <Images size={21} />
          </div>
          <div>
            <span>Total Media</span>
            <strong>186</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon green">
            <Image size={21} />
          </div>
          <div>
            <span>Images</span>
            <strong>148</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon orange">
            <Video size={21} />
          </div>
          <div>
            <span>Videos</span>
            <strong>38</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon purple">
            <HardDrive size={21} />
          </div>
          <div>
            <span>Storage Used</span>
            <strong>2.4 GB</strong>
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
            </select>
          </div>
        </div>

        {view === 'grid' ? (
          <div className="media-grid">
            {filteredMedia.map((item) => (
              <article className="media-card" key={item.id}>
                <div className={`media-preview ${item.type.toLowerCase()}`}>
                  {item.type === 'Image' ? (
                    <FileImage size={42} />
                  ) : (
                    <Film size={42} />
                  )}

                  <span className="media-type-label">{item.type}</span>
                </div>

                <div className="media-card-details">
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.filename}</span>
                  </div>

                  <button
                    type="button"
                    aria-label={`More options for ${item.name}`}
                  >
                    <MoreHorizontal size={19} />
                  </button>
                </div>

                <div className="media-card-meta">
                  <span>{item.size}</span>
                  <span>{item.date}</span>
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
                        {item.type === 'Image' ? (
                          <FileImage size={19} />
                        ) : (
                          <Film size={19} />
                        )}
                        <strong>{item.filename}</strong>
                      </div>
                    </td>
                    <td>{item.type}</td>
                    <td>{item.size}</td>
                    <td>{item.date}</td>
                    <td>
                      <button
                        type="button"
                        className="media-more-button"
                        aria-label={`More options for ${item.name}`}
                      >
                        <MoreHorizontal size={19} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filteredMedia.length === 0 && (
          <div className="media-empty-state">
            <Images size={30} />
            <strong>No media found</strong>
            <span>Try another search or change the media filter.</span>
          </div>
        )}

        <div className="admin-table-footer">
          Showing {filteredMedia.length} of {mediaItems.length} files
        </div>
      </section>
    </div>
  );
}
