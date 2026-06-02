import './DashboardPreview.css';

const BARS = [
  { h: 55, color: 'primary', lbl: 'Jan' },
  { h: 70, color: 'primary', lbl: 'Feb' },
  { h: 45, color: 'secondary', lbl: 'Mar' },
  { h: 80, color: 'primary', lbl: 'Apr' },
  { h: 65, color: 'primary', lbl: 'May' },
  { h: 90, color: 'accent', lbl: 'Jun' },
];

const CHANNELS = [
  { label: 'Organic', pct: 72, cls: '' },
  { label: 'Paid', pct: 48, cls: 'sec' },
  { label: 'Referral', pct: 31, cls: 'acc' },
];

export default function DashboardPreview() {
  return (
    <div className="pdash">
      {/* Sidebar */}
      <div className="pdash-sidebar">
        <div className="pdash-nav-icon pdash-nav-icon--active" />
        {[1, 2, 3].map(i => (
          <div key={i} className="pdash-nav-icon" />
        ))}
      </div>

      {/* Main content */}
      <div className="pdash-main">
        {/* Stat row */}
        <div className="pdash-stat-row">
          {[
            { num: '2,847', lbl: 'Users', cls: '' },
            { num: '94.2%', lbl: 'Retention', cls: 'sec' },
            { num: '$12.4k', lbl: 'Revenue', cls: 'acc' },
          ].map(s => (
            <div key={s.lbl} className="pdash-stat">
              <div className={`pdash-stat-num pdash-stat-num--${s.cls || 'pri'}`}>{s.num}</div>
              <div className="pdash-stat-lbl">{s.lbl}</div>
            </div>
          ))}
        </div>

        {/* Bar chart */}
        <div className="pdash-chart">
          <div className="pdash-chart-title">Monthly Performance</div>
          <div className="pdash-bars">
            {BARS.map(b => (
              <div key={b.lbl} className="pdash-bar-wrap">
                <div
                  className={`pdash-bar pdash-bar--${b.color}`}
                  style={{ height: `${b.h}%` }}
                />
                <div className="pdash-bar-lbl">{b.lbl}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress bars */}
        <div className="pdash-chart">
          <div className="pdash-chart-title">Channel Breakdown</div>
          {CHANNELS.map(c => (
            <div key={c.label} className="pdash-progress-row">
              <div className="pdash-progress-label">{c.label}</div>
              <div className="pdash-progress-track">
                <div
                  className={`pdash-progress-fill ${c.cls ? `pdash-progress-fill--${c.cls}` : ''}`}
                  style={{ width: `${c.pct}%` }}
                />
              </div>
              <div className="pdash-progress-val">{c.pct}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
