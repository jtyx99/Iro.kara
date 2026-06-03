import './MobilePreview.css';

const NOTIFS = [
  { icon: '★', cls: 'acc',  title: 'New palette saved',     body: 'Sunset Gradient is now in your library.', unread: true,  time: '2m' },
  { icon: '↑', cls: 'pri',  title: 'Export complete',       body: 'Your CSS file is ready to download.',     unread: true,  time: '18m' },
  { icon: '◎', cls: 'sec',  title: 'Alice liked your post', body: '"This palette is gorgeous!" — Alice C.', unread: false, time: '1h' },
  { icon: '✦', cls: 'pri',  title: 'Pro tip',               body: 'Try the Harmonise tool to find matching colours.', unread: false, time: '2h' },
];

export default function NotificationsPreview() {
  return (
    <div className="pphone-frame">
      <div className="pphone-screen">
        <div className="pphone-status">
          <span className="pphone-status-time">9:41</span>
          <div className="pphone-status-icons">
            <div className="pphone-status-icon pphone-status-icon--bright" />
          </div>
        </div>
        <div className="pnotif-header">
          <div className="pnotif-title">Notifications</div>
          <div className="pnotif-clear">Clear all</div>
        </div>
        <div className="pnotif-list">
          {NOTIFS.map((n, i) => (
            <div key={i} className={`pnotif-item ${n.unread ? 'pnotif-item--unread' : ''}`}>
              <div className={`pnotif-icon pnotif-icon--${n.cls}`}>{n.icon}</div>
              <div className="pnotif-body">
                <div className="pnotif-item-title">{n.title}</div>
                <div className="pnotif-item-body">{n.body}</div>
              </div>
              <div className="pnotif-meta">
                {n.unread && <div className="pnotif-dot" />}
                <div className="pnotif-time">{n.time}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="pphone-nav">
          {['Home','Search','Profile','Notifs'].map((l, i) => (
            <div key={l} className="pphone-nav-item">
              <div className={`pphone-nav-icon ${i === 3 ? 'pphone-nav-icon--active' : ''}`} />
              <div className={`pphone-nav-label ${i === 3 ? 'pphone-nav-label--active' : ''}`}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
