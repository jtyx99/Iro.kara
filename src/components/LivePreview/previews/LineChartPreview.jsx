import './DashboardPreview.css';

export default function LineChartPreview() {
  return (
    <div className="pdash-line-wrap">
      <div className="pdash-line-header">
        <div className="pdash-line-title">Revenue Over Time</div>
        <div className="pdash-line-legend">
          <span className="pdash-legend-dot pdash-legend-dot--pri" />This Year
          <span className="pdash-legend-dot pdash-legend-dot--sec" />Last Year
        </div>
      </div>
      <div className="pdash-line-chart">
        {/* Y-axis labels */}
        <div className="pdash-line-yaxis">
          {['60k','40k','20k','0'].map(l => (
            <div key={l} className="pdash-line-ylabel">{l}</div>
          ))}
        </div>
        {/* Chart area */}
        <div className="pdash-line-area-wrap">
          <div className="pdash-line-grid">
            {[0,1,2,3].map(i => <div key={i} className="pdash-line-gridline" />)}
          </div>
          {/* Area fills using clip-path polygon */}
          <div className="pdash-line-area pdash-line-area--pri" />
          <div className="pdash-line-area pdash-line-area--sec" />
        </div>
      </div>
      <div className="pdash-line-xaxis">
        {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'].map(m => (
          <div key={m} className="pdash-line-xlabel">{m}</div>
        ))}
      </div>
    </div>
  );
}
