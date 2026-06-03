import './DashboardPreview.css';

const KPIS = [
  { value: '2,847', label: 'Total Users',    trend: '+12%', up: true,  cls: 'pri' },
  { value: '94.2%', label: 'Retention Rate', trend: '+2%',  up: true,  cls: 'sec' },
  { value: '$12.4k',label: 'Monthly Revenue',trend: '+8%',  up: true,  cls: 'acc' },
  { value: '142',   label: 'Open Tickets',   trend: '-3%',  up: false, cls: 'pri' },
];

export default function KpiStripPreview() {
  return (
    <div className="pdash-kpi-wrap">
      <div className="pdash-kpi-header">
        <div className="pdash-kpi-title">Key Performance Indicators</div>
        <div className="pdash-kpi-period">Last 30 days</div>
      </div>
      <div className="pdash-kpi-grid">
        {KPIS.map(k => (
          <div key={k.label} className="pdash-kpi-card">
            <div className={`pdash-kpi-value pdash-stat-num--${k.cls}`}>{k.value}</div>
            <div className="pdash-kpi-label">{k.label}</div>
            <div className={`pdash-kpi-trend ${k.up ? 'pdash-kpi-trend--up' : 'pdash-kpi-trend--down'}`}>
              {k.up ? '▲' : '▼'} {k.trend}
            </div>
            <div className={`pdash-kpi-sparkline pdash-kpi-sparkline--${k.cls}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
