import './DataTablePreview.css';

const ROWS = [
  { name: 'Alice Chen',    role: 'Designer',    project: 'Brand System',  status: 'active',   avatar: 'AC' },
  { name: 'Ben Okafor',    role: 'Developer',   project: 'Mobile App',    status: 'review',   avatar: 'BO' },
  { name: 'Clara Müller',  role: 'PM',          project: 'Web Platform',  status: 'active',   avatar: 'CM' },
  { name: 'David Park',    role: 'Designer',    project: 'Dashboard',     status: 'inactive', avatar: 'DP' },
  { name: 'Elena Torres',  role: 'Developer',   project: 'API Gateway',   status: 'active',   avatar: 'ET' },
];

const STATUS_LABELS = { active: 'Active', review: 'In Review', inactive: 'Inactive' };

export default function DataTablePreview() {
  return (
    <div className="dt-wrap">
      <div className="dt-toolbar">
        <div className="dt-title">Team Members</div>
        <div className="dt-toolbar-right">
          <div className="dt-search" />
          <button className="dt-add-btn">+ Add Member</button>
        </div>
      </div>
      <table className="dt-table">
        <thead>
          <tr className="dt-head-row">
            <th className="dt-th">Name</th>
            <th className="dt-th">Role</th>
            <th className="dt-th">Project</th>
            <th className="dt-th">Status</th>
            <th className="dt-th dt-th--actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row, i) => (
            <tr key={row.name} className={`dt-row ${i % 2 === 0 ? 'dt-row--alt' : ''}`}>
              <td className="dt-td">
                <div className="dt-user">
                  <div className="dt-avatar">{row.avatar}</div>
                  <div>
                    <div className="dt-name">{row.name}</div>
                  </div>
                </div>
              </td>
              <td className="dt-td dt-td--muted">{row.role}</td>
              <td className="dt-td dt-td--muted">{row.project}</td>
              <td className="dt-td">
                <span className={`dt-status dt-status--${row.status}`}>
                  {STATUS_LABELS[row.status]}
                </span>
              </td>
              <td className="dt-td dt-td--actions">
                <button className="dt-action-btn">Edit</button>
                <button className="dt-action-btn dt-action-btn--del">✕</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="dt-footer">
        <span className="dt-footer-text">Showing 5 of 24 members</span>
        <div className="dt-pagination">
          <button className="dt-page-btn dt-page-btn--active">1</button>
          <button className="dt-page-btn">2</button>
          <button className="dt-page-btn">3</button>
        </div>
      </div>
    </div>
  );
}
