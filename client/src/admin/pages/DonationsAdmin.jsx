
import { useMemo, useState } from 'react';

const initialCampaigns = [
  {
    id: 1,
    title: 'Support Community Programmes',
    category: 'General Support',
    target: 500000,
    raised: 325000,
    supporters: 48,
    status: 'Published',
    description: 'Help sustain community-based programmes and essential activities.',
  },
  {
    id: 2,
    title: 'Digital Skills for Young People',
    category: 'Education',
    target: 250000,
    raised: 142000,
    supporters: 32,
    status: 'Published',
    description: 'Support access to digital learning resources and practical skills.',
  },
  {
    id: 3,
    title: 'Equip Our Community Centre',
    category: 'Equipment',
    target: 350000,
    raised: 85000,
    supporters: 14,
    status: 'Draft',
    description: 'Help provide computers, furniture and essential learning equipment.',
  },
  {
    id: 4,
    title: 'Women and Girls Empowerment',
    category: 'Community Support',
    target: 200000,
    raised: 118000,
    supporters: 21,
    status: 'Published',
    description: 'Support initiatives that strengthen opportunities for women and girls.',
  },
];

function DonationsAdmin() {
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Published', 'Draft'];

  const filteredCampaigns = useMemo(() => {
    return campaigns.filter((campaign) => {
      const matchesStatus =
        activeFilter === 'All' || campaign.status === activeFilter;

      const searchText =
        `${campaign.title} ${campaign.category}`.toLowerCase();

      return matchesStatus && searchText.includes(search.toLowerCase());
    });
  }, [campaigns, search, activeFilter]);

  const totalRaised = campaigns.reduce(
    (total, campaign) => total + campaign.raised,
    0
  );

  const totalSupporters = campaigns.reduce(
    (total, campaign) => total + campaign.supporters,
    0
  );

  const publishedCount = campaigns.filter(
    (campaign) => campaign.status === 'Published'
  ).length;

  const handleToggleStatus = (id) => {
    setCampaigns((currentCampaigns) =>
      currentCampaigns.map((campaign) =>
        campaign.id === id
          ? {
              ...campaign,
              status:
                campaign.status === 'Published' ? 'Draft' : 'Published',
            }
          : campaign
      )
    );
  };

  const formatCurrency = (amount) =>
    `KES ${amount.toLocaleString('en-KE')}`;

  return (
    <div className="admin-page donations-admin">
      <div className="admin-page-heading">
        <div>
          <span className="admin-eyebrow">FUNDRAISING &amp; COMMUNITY SUPPORT</span>
          <h1>Donations &amp; Support</h1>
          <p>Manage fundraising campaigns and the ways people can support the organisation.</p>
        </div>

        <button
          type="button"
          className="admin-primary-button"
          onClick={() =>
            window.alert('Campaign creation will be connected to the backend later.')
          }
        >
          + Create Campaign
        </button>
      </div>

      <div className="donations-stats-grid">
        <div className="donations-stat-card">
          <span className="donations-stat-icon donations-icon-green">KSh</span>
          <div>
            <strong>{formatCurrency(totalRaised)}</strong>
            <span>Illustrative Funds Raised</span>
          </div>
        </div>

        <div className="donations-stat-card">
          <span className="donations-stat-icon donations-icon-blue">◎</span>
          <div>
            <strong>{totalSupporters}</strong>
            <span>Sample Supporters</span>
          </div>
        </div>

        <div className="donations-stat-card">
          <span className="donations-stat-icon donations-icon-purple">▤</span>
          <div>
            <strong>{campaigns.length.toString().padStart(2, '0')}</strong>
            <span>Total Campaigns</span>
          </div>
        </div>

        <div className="donations-stat-card">
          <span className="donations-stat-icon donations-icon-gold">✓</span>
          <div>
            <strong>{publishedCount.toString().padStart(2, '0')}</strong>
            <span>Published Campaigns</span>
          </div>
        </div>
      </div>

      <section className="admin-panel donations-campaign-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Fundraising Campaigns</h2>
            <p>Manage the campaigns displayed on the public donations page.</p>
          </div>
          <span className="donations-count">
            {filteredCampaigns.length} campaigns
          </span>
        </div>

        <div className="donations-toolbar">
          <div className="donations-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search campaigns or categories..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="donations-filters">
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

        {filteredCampaigns.length > 0 ? (
          <div className="donations-campaign-list">
            {filteredCampaigns.map((campaign) => {
              const percentage =
                campaign.target > 0
                  ? Math.min(
                      Math.round((campaign.raised / campaign.target) * 100),
                      100
                    )
                  : 0;

              return (
                <article className="donations-campaign-card" key={campaign.id}>
                  <div className="donations-campaign-heading">
                    <div className="donations-campaign-icon">♡</div>

                    <div className="donations-campaign-title">
                      <div className="donations-title-row">
                        <h3>{campaign.title}</h3>
                        <span
                          className={`donations-status ${
                            campaign.status === 'Published'
                              ? 'published'
                              : 'draft'
                          }`}
                        >
                          {campaign.status}
                        </span>
                      </div>
                      <span className="donations-category">
                        {campaign.category}
                      </span>
                    </div>
                  </div>

                  <p className="donations-description">
                    {campaign.description}
                  </p>

                  <div className="donations-progress-labels">
                    <span>Raised: {formatCurrency(campaign.raised)}</span>
                    <span>Target: {formatCurrency(campaign.target)}</span>
                  </div>

                  <div
                    className="donations-progress-track"
                    role="progressbar"
                    aria-label={`${campaign.title} fundraising progress`}
                    aria-valuenow={percentage}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="donations-progress-fill"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <div className="donations-campaign-footer">
                    <span>{percentage}% of target</span>
                    <span>{campaign.supporters} sample supporters</span>
                  </div>

                  <div className="donations-campaign-actions">
                    <button
                      type="button"
                      className="donations-edit-button"
                      onClick={() =>
                        window.alert('Campaign editing will be connected later.')
                      }
                    >
                      Edit campaign
                    </button>

                    <button
                      type="button"
                      className="donations-status-button"
                      onClick={() => handleToggleStatus(campaign.id)}
                    >
                      {campaign.status === 'Published'
                        ? 'Unpublish'
                        : 'Publish'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="donations-empty-state">
            <span>♡</span>
            <h3>No campaigns found</h3>
            <p>Try another search term or change the status filter.</p>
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

      <section className="admin-panel donations-methods-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Ways to Support</h2>
            <p>Payment and non-financial support options to configure for the public website.</p>
          </div>
        </div>

        <div className="donations-methods-grid">
          <div className="donations-method-card">
            <span className="donations-method-icon mpesa">M</span>
            <div>
              <h3>M-Pesa</h3>
              <p>Configure approved Paybill or Till payment instructions.</p>
              <span className="donations-method-tag">Configuration pending</span>
            </div>
          </div>

          <div className="donations-method-card">
            <span className="donations-method-icon bank">▤</span>
            <div>
              <h3>Bank Transfer</h3>
              <p>Provide verified organisational bank transfer details.</p>
              <span className="donations-method-tag">Configuration pending</span>
            </div>
          </div>

          <div className="donations-method-card">
            <span className="donations-method-icon skills">✦</span>
            <div>
              <h3>Donate Skills</h3>
              <p>Invite professionals to volunteer their time and expertise.</p>
              <span className="donations-method-tag">Information pending</span>
            </div>
          </div>

          <div className="donations-method-card">
            <span className="donations-method-icon items">□</span>
            <div>
              <h3>Donate Equipment</h3>
              <p>List verified material and equipment support needs.</p>
              <span className="donations-method-tag">Information pending</span>
            </div>
          </div>
        </div>
      </section>

      <div className="donations-notice">
        <span>ⓘ</span>
        <p>
          <strong>Prototype notice:</strong> All campaign amounts, supporter
          counts and progress figures are illustrative. No real donations are
          being collected or processed. Payment details must be verified and
          approved before they appear publicly.
        </p>
      </div>
    </div>
  );
}

export default DonationsAdmin;
