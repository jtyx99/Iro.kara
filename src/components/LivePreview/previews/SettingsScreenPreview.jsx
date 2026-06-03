import './MobilePreview.css';

const SECTIONS = [
  { title: 'Account', items: ['Edit Profile', 'Change Password', 'Privacy'] },
  { title: 'Preferences', items: ['Dark Mode', 'Notifications', 'Language'] },
];

export default function SettingsScreenPreview() {
  return (
    <div className="pphone-frame">
      <div className="pphone-screen">
        <div className="pphone-status">
          <span className="pphone-status-time">9:41</span>
          <div className="pphone-status-icons">
            <div className="pphone-status-icon pphone-status-icon--bright" />
          </div>
        </div>
        <div className="psettings-header">
          <div className="psettings-back">←</div>
          <div className="psettings-title">Settings</div>
        </div>
        {/* Profile mini-card */}
        <div className="psettings-profile-card">
          <div className="psettings-profile-avatar" />
          <div className="psettings-profile-text">
            <div className="psettings-profile-name" />
            <div className="psettings-profile-email" />
          </div>
          <div className="psettings-chevron">›</div>
        </div>
        {SECTIONS.map(sec => (
          <div key={sec.title}>
            <div className="psettings-section-label">{sec.title}</div>
            <div className="psettings-group">
              {sec.items.map((item, i) => (
                <div key={item} className={`psettings-row ${i < sec.items.length - 1 ? 'psettings-row--border' : ''}`}>
                  <div className="psettings-row-icon" />
                  <div className="psettings-row-label">{item}</div>
                  {item === 'Dark Mode' || item === 'Notifications'
                    ? <div className="psettings-toggle"><div className="psettings-toggle-thumb" /></div>
                    : <div className="psettings-chevron">›</div>
                  }
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="psettings-logout">Sign Out</div>
      </div>
    </div>
  );
}
