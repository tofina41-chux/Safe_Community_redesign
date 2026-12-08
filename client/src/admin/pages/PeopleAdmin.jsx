
import { useMemo, useState } from 'react';

const initialPeople = [
  {
    id: 1,
    name: 'Board Chairperson',
    role: 'Chairperson',
    group: 'Board of Directors',
    category: 'Board',
    status: 'Published',
    initials: 'BC',
    colour: 'blue',
    bio: 'Provides strategic leadership and governance oversight for the organisation.',
  },
  {
    id: 2,
    name: 'Board Member',
    role: 'Board Member',
    group: 'Board of Directors',
    category: 'Board',
    status: 'Published',
    initials: 'BM',
    colour: 'green',
    bio: 'Supports organisational governance, accountability and strategic direction.',
  },
  {
    id: 3,
    name: 'Executive Director',
    role: 'Executive Director',
    group: 'Management Team',
    category: 'Management',
    status: 'Published',
    initials: 'ED',
    colour: 'coral',
    bio: 'Leads the organisation’s programmes, partnerships and daily operations.',
  },
  {
    id: 4,
    name: 'Programme Coordinator',
    role: 'Programme Coordinator',
    group: 'Management Team',
    category: 'Management',
    status: 'Published',
    initials: 'PC',
    colour: 'purple',
    bio: 'Coordinates programme implementation and community engagement activities.',
  },
  {
    id: 5,
    name: 'Communications Officer',
    role: 'Communications Officer',
    group: 'Staff Team',
    category: 'Staff',
    status: 'Draft',
    initials: 'CO',
    colour: 'gold',
    bio: 'Supports organisational communication, storytelling and public engagement.',
  },
];

function PeopleAdmin() {
  const [people, setPeople] = useState(initialPeople);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Board', 'Management', 'Staff'];

  const filteredPeople = useMemo(() => {
    return people.filter((person) => {
      const matchesFilter =
        activeFilter === 'All' || person.category === activeFilter;

      const searchText =
        `${person.name} ${person.role} ${person.group}`.toLowerCase();

      return matchesFilter && searchText.includes(search.toLowerCase());
    });
  }, [people, search, activeFilter]);

  const publishedCount = people.filter(
    (person) => person.status === 'Published'
  ).length;

  const draftCount = people.filter(
    (person) => person.status === 'Draft'
  ).length;

  const handleToggleStatus = (id) => {
    setPeople((currentPeople) =>
      currentPeople.map((person) =>
        person.id === id
          ? {
              ...person,
              status:
                person.status === 'Published' ? 'Draft' : 'Published',
            }
          : person
      )
    );
  };

  return (
    <div className="admin-page people-admin">
      <div className="admin-page-heading">
        <div>
          <span className="admin-eyebrow">ORGANISATION DIRECTORY</span>
          <h1>People &amp; Board</h1>
          <p>Manage board members, leadership and organisation profiles.</p>
        </div>

        <button
          type="button"
          className="admin-primary-button"
          onClick={() =>
            window.alert('Profile creation will be connected to the backend later.')
          }
        >
          + Add Person
        </button>
      </div>

      <div className="people-stats-grid">
        <div className="people-stat-card">
          <span className="people-stat-icon people-icon-blue">♙</span>
          <div>
            <strong>{people.length.toString().padStart(2, '0')}</strong>
            <span>Total Profiles</span>
          </div>
        </div>

        <div className="people-stat-card">
          <span className="people-stat-icon people-icon-green">✓</span>
          <div>
            <strong>{publishedCount.toString().padStart(2, '0')}</strong>
            <span>Published Profiles</span>
          </div>
        </div>

        <div className="people-stat-card">
          <span className="people-stat-icon people-icon-gold">◷</span>
          <div>
            <strong>{draftCount.toString().padStart(2, '0')}</strong>
            <span>Draft Profiles</span>
          </div>
        </div>

        <div className="people-stat-card">
          <span className="people-stat-icon people-icon-purple">◎</span>
          <div>
            <strong>
              {people.filter((person) => person.category === 'Board').length
                .toString()
                .padStart(2, '0')}
            </strong>
            <span>Board Members</span>
          </div>
        </div>
      </div>

      <section className="admin-panel people-directory-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Organisation Directory</h2>
            <p>Manage the people and leadership profiles displayed on the website.</p>
          </div>
          <span className="people-count">{filteredPeople.length} profiles</span>
        </div>

        <div className="people-toolbar">
          <div className="people-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search by name, role or team..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="people-filters">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={activeFilter === filter ? 'active' : ''}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {filteredPeople.length > 0 ? (
          <div className="people-grid">
            {filteredPeople.map((person) => (
              <article className="people-card" key={person.id}>
                <div className="people-card-top">
                  <div className={`people-avatar ${person.colour}`}>
                    {person.initials}
                  </div>

                  <span
                    className={`people-status ${
                      person.status === 'Published' ? 'published' : 'draft'
                    }`}
                  >
                    {person.status}
                  </span>
                </div>

                <div className="people-card-content">
                  <span className="people-category">{person.group}</span>
                  <h3>{person.name}</h3>
                  <p className="people-role">{person.role}</p>
                  <p className="people-bio">{person.bio}</p>
                </div>

                <div className="people-card-footer">
                  <button
                    type="button"
                    className="people-action-button"
                    onClick={() =>
                      window.alert('Profile editing will be connected later.')
                    }
                  >
                    Edit profile
                  </button>

                  <button
                    type="button"
                    className="people-status-button"
                    onClick={() => handleToggleStatus(person.id)}
                  >
                    {person.status === 'Published' ? 'Unpublish' : 'Publish'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="people-empty-state">
            <span>⌕</span>
            <h3>No profiles found</h3>
            <p>Try another search term or choose a different category.</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setActiveFilter('All');
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <div className="people-notice">
        <span>ⓘ</span>
        <p>
          <strong>Profile management preview:</strong> These are sample profiles.
          Profile photos, biographies, board appointments and publishing changes
          will be stored in Supabase when backend integration is implemented.
        </p>
      </div>
    </div>
  );
}

export default PeopleAdmin;
