import './DashboardPreview.css';

const TOGGLES = [
  { label: 'Email notifications', on: true },
  { label: 'Dark mode',           on: false },
  { label: 'Auto-save palettes',  on: true },
  { label: 'Share analytics',     on: false },
];

export default function SettingsPanelPreview() {
  return (
    <div className="pdash-settings-wrap">
      {/* Profile header */}
      <div className="pdash-settings-profile">
        <div className="pdash-settings-avatar" />
        <div>
          <div className="pdash-settings-name" />
          <div className="pdash-settings-email" />
        </div>
        <button className="pdash-settings-edit-btn">Edit</button>
      </div>

      <div className="pdash-settings-divider" />

      {/* Toggle rows */}
      <div className="pdash-settings-section-label">Preferences</div>
      {TOGGLES.map(t => (
        <div key={t.label} className="pdash-settings-row">
          <div className="pdash-settings-row-label">{t.label}</div>
          <div className={`pdash-toggle ${t.on ? 'pdash-toggle--on' : ''}`}>
            <div className="pdash-toggle-thumb" />
          </div>
        </div>
      ))}

      <div className="pdash-settings-divider" />

      {/* Action buttons */}
      <div className="pdash-settings-actions">
        <button className="pdash-settings-btn pdash-settings-btn--primary">Save Changes</button>
        <button className="pdash-settings-btn pdash-settings-btn--ghost">Cancel</button>
      </div>
    </div>
  );
}
