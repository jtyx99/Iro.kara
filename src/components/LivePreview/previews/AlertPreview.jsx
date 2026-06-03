import './AlertPreview.css';

const ALERTS = [
  {
    variant: 'info',
    icon: 'ℹ',
    title: 'Update available',
    body: 'A new version of the app is ready to install.',
    action: 'Update now',
  },
  {
    variant: 'success',
    icon: '✓',
    title: 'Changes saved',
    body: 'Your palette has been exported successfully.',
    action: 'View file',
  },
  {
    variant: 'warning',
    icon: '⚠',
    title: 'Approaching limit',
    body: 'You have used 8 of your 10 colour slots.',
    action: 'Upgrade',
  },
  {
    variant: 'danger',
    icon: '✕',
    title: 'Export failed',
    body: 'Could not generate the PNG. Please try again.',
    action: 'Retry',
  },
];

export default function AlertPreview() {
  return (
    <div className="ap-wrap">
      <div className="ap-section-label">Alerts &amp; Notifications</div>
      <div className="ap-list">
        {ALERTS.map(alert => (
          <div key={alert.variant} className={`ap-alert ap-alert--${alert.variant}`}>
            <div className="ap-icon-wrap">
              <span className="ap-icon">{alert.icon}</span>
            </div>
            <div className="ap-body">
              <div className="ap-title">{alert.title}</div>
              <div className="ap-text">{alert.body}</div>
            </div>
            <button className="ap-action">{alert.action}</button>
            <button className="ap-close">✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}
