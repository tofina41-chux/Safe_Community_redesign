
import { useState } from 'react';
import {
  Search,
  Plus,
  CalendarDays,
  MapPin,
  Clock3,
  Users,
  MoreHorizontal,
  ArrowUpRight,
  CalendarCheck,
  CalendarClock,
} from 'lucide-react';

const events = [
  {
    id: 1,
    title: 'Community Empowerment Forum',
    category: 'Community',
    date: '16 December 2026',
    time: '10:00 AM',
    venue: 'Mombasa Community Centre',
    attendees: '120 expected',
    status: 'Published',
    featured: true,
  },
  {
    id: 2,
    title: 'Youth Skills Workshop',
    category: 'Training',
    date: '19 December 2026',
    time: '09:00 AM',
    venue: 'Training Centre',
    attendees: '60 expected',
    status: 'Published',
    featured: true,
  },
  {
    id: 3,
    title: 'Women in Community Development',
    category: 'Empowerment',
    date: '22 December 2026',
    time: '11:00 AM',
    venue: 'Community Hall',
    attendees: '80 expected',
    status: 'Draft',
    featured: false,
  },
  {
    id: 4,
    title: 'Community Awareness Campaign',
    category: 'Outreach',
    date: '12 November 2026',
    time: '08:30 AM',
    venue: 'Local Community Grounds',
    attendees: '150 attended',
    status: 'Completed',
    featured: false,
  },
  {
    id: 5,
    title: 'Annual Community Gathering',
    category: 'Community',
    date: '05 October 2026',
    time: '10:00 AM',
    venue: 'Community Centre',
    attendees: '200 attended',
    status: 'Completed',
    featured: false,
  },
];

export default function EventsAdmin() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.category.toLowerCase().includes(search.toLowerCase()) ||
      event.venue.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' || event.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="admin-page events-page">

      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">CONTENT MANAGEMENT</p>
          <h1>Events</h1>
          <p>
            Create, organise and publish events, activities
            and important community announcements.
          </p>
        </div>

        <button className="admin-primary-button" type="button">
          <Plus size={18} />
          Create Event
        </button>
      </div>

      {/* STATISTICS */}
      <div className="admin-stats-grid events-stats-grid">

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon blue">
              <CalendarDays size={19} />
            </span>
          </div>
          <h2 className="admin-stat-value">12</h2>
          <p className="admin-stat-label">Total Events</p>
          <span className="admin-stat-note">Illustrative data</span>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon green">
              <CalendarCheck size={19} />
            </span>
          </div>
          <h2 className="admin-stat-value">04</h2>
          <p className="admin-stat-label">Upcoming Events</p>
          <span className="admin-stat-note">Illustrative data</span>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon coral">
              <CalendarClock size={19} />
            </span>
          </div>
          <h2 className="admin-stat-value">08</h2>
          <p className="admin-stat-label">Past Events</p>
          <span className="admin-stat-note">Illustrative data</span>
        </div>

      </div>

      {/* EVENTS TABLE */}
      <section className="admin-panel events-panel">

        <div className="admin-panel-heading">
          <div>
            <h2>All Events</h2>
            <p>Manage your organisation's event calendar.</p>
          </div>

          <span className="events-count">
            {filteredEvents.length} events
          </span>
        </div>

        <div className="events-toolbar">
          <div className="events-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search events..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="events-list">

          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <article className="events-card" key={event.id}>

                <div className="events-date-block">
                  <CalendarDays size={23} />
                  <span>{event.date.split(' ')[0]}</span>
                  <small>{event.date.split(' ')[1]}</small>
                </div>

                <div className="events-main-details">

                  <div className="events-title-row">
                    <div>
                      <span className="events-category">
                        {event.category}
                      </span>
                      <h3>{event.title}</h3>
                    </div>

                    <span
                      className={`events-status ${event.status.toLowerCase()}`}
                    >
                      {event.status}
                    </span>
                  </div>

                  <div className="events-meta">
                    <span>
                      <Clock3 size={13} />
                      {event.time}
                    </span>

                    <span>
                      <MapPin size={13} />
                      {event.venue}
                    </span>

                    <span>
                      <Users size={13} />
                      {event.attendees}
                    </span>
                  </div>

                  {event.featured && (
                    <span className="events-featured">
                      Featured on website
                    </span>
                  )}
                </div>

                <button
                  className="events-menu"
                  type="button"
                  aria-label={`More options for ${event.title}`}
                >
                  <MoreHorizontal size={20} />
                </button>

              </article>
            ))
          ) : (
            <div className="media-empty-state">
              <CalendarDays size={34} />
              <strong>No events found</strong>
              <span>Try another search or status filter.</span>
            </div>
          )}

        </div>

      </section>

      {/* EVENT MANAGEMENT NOTE */}
      <div className="events-notice">
        <CalendarCheck size={18} />
        <div>
          <strong>Event management workspace</strong>
          <p>
            Published events will eventually appear on the public
            website, while authorised staff manage registrations,
            event images and updates from this dashboard.
          </p>
        </div>
      </div>

    </div>
  );
}
