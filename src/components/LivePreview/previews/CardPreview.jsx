import './CardPreview.css';

export default function CardPreview() {
  return (
    <div className="preview-card">
      <div className="preview-card-header">
        <div className="preview-card-avatar" />
        <div className="preview-card-header-text">
          <div className="preview-card-name" />
          <div className="preview-card-role" />
        </div>
      </div>
      <div className="preview-card-body">
        <div className="preview-card-line preview-card-line--full" />
        <div className="preview-card-line preview-card-line--three-quarter" />
        <div className="preview-card-line preview-card-line--half" />
      </div>
      <div className="preview-card-footer">
        <div className="preview-card-tag">Design</div>
        <div className="preview-card-tag">UI/UX</div>
        <button className="preview-card-btn">View Profile</button>
      </div>
    </div>
  );
}
