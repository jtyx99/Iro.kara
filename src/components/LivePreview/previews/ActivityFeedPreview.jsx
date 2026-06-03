import './DashboardPreview.css';

const EVENTS = [
  { icon: '✦', cls: 'pri',  who: 'Alice Chen',   action: 'exported palette to CSS',        time: '2m ago' },
  { icon: '◎', cls: 'sec',  who: 'Ben Okafor',   action: 'created a new palette — Ocean',  time: '18m ago' },
  { icon: '★', cls: 'acc',  who: 'Clara Müller',  action: 'saved Sunset Gradient',          time: '1h ago' },
  { icon: '↑', cls: 'pri',  who: 'David Park',   action: 'uploaded an image for extraction', time: '2h ago' },
  { icon: '◎', cls: 'muted',who: 'Elena Torres',  action: 'deleted palette — Draft 3',      time: '3h ago' },
];

export default function ActivityFeedPreview() {
  return (
    <div className="pdash-feed-wrap">
      <div className="pdash-feed-header">
        <div className="pdash-feed-title">Recent Activity</div>
        <div className="pdash-feed-link">View all →</div>
      </div>
      <div className="pdash-feed-list">
        {EVENTS.map((e, i) => (
          <div key={i} className="pdash-feed-item">
            <div className={`pdash-feed-icon pdash-feed-icon--${e.cls}`}>{e.icon}</div>
            <div className="pdash-feed-body">
              <span className="pdash-feed-who">{e.who}</span>
              <span className="pdash-feed-action"> {e.action}</span>
            </div>
            <div className="pdash-feed-time">{e.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
