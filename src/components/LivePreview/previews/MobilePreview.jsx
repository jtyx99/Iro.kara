import './MobilePreview.css';

const NAV_ITEMS = ['Home', 'Search', 'Profile', 'Settings'];

const LIST_ITEMS = [
  { grad: 'primary-secondary', badge: '3' },
  { grad: 'secondary-accent', badge: null },
  { grad: 'accent-primary', badge: null },
];

export default function MobilePreview() {
  return (
    <div className="pphone-frame">
      <div className="pphone-screen">
        {/* Status bar */}
        <div className="pphone-status">
          <span className="pphone-status-time">9:41</span>
          <div className="pphone-status-icons">
            <div className="pphone-status-icon" />
            <div className="pphone-status-icon pphone-status-icon--med" />
            <div className="pphone-status-icon pphone-status-icon--sm pphone-status-icon--bright" />
          </div>
        </div>

        {/* Header */}
        <div className="pphone-header">
          <div className="pphone-header-title">Discover</div>
          <div className="pphone-search">
            <div className="pphone-search-icon" />
            <div className="pphone-search-text" />
          </div>
        </div>

        {/* Tabs */}
        <div className="pphone-tabs">
          {['All', 'Recent', 'Saved'].map((t, i) => (
            <div key={t} className={`pphone-tab ${i === 0 ? 'pphone-tab--active' : ''}`}>{t}</div>
          ))}
        </div>

        {/* List */}
        <div className="pphone-list">
          {LIST_ITEMS.map((item, i) => (
            <div key={i} className="pphone-list-item">
              <div className={`pphone-item-icon pphone-item-icon--${item.grad}`} />
              <div className="pphone-item-text">
                <div className="pphone-item-title" />
                <div className="pphone-item-sub" />
              </div>
              {item.badge && (
                <div className="pphone-item-badge">{item.badge}</div>
              )}
            </div>
          ))}
        </div>

        {/* FAB */}
        <div className="pphone-fab">+</div>

        {/* Bottom nav */}
        <div className="pphone-nav">
          {NAV_ITEMS.map((label, i) => (
            <div key={label} className="pphone-nav-item">
              <div className={`pphone-nav-icon ${i === 0 ? 'pphone-nav-icon--active' : ''}`} />
              <div className={`pphone-nav-label ${i === 0 ? 'pphone-nav-label--active' : ''}`}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
