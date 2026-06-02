import './ButtonSetPreview.css';

export default function ButtonSetPreview() {
  return (
    <div className="preview-buttons">
      <div className="preview-buttons-bg">
        <button className="pbtn pbtn-primary">Primary</button>
        <button className="pbtn pbtn-secondary">Secondary</button>
        <button className="pbtn pbtn-outlined">Outlined</button>
        <button className="pbtn pbtn-accent">Accent</button>
        <div className="pbtn-row2">
          <button className="pbtn pbtn-ghost">Ghost</button>
          <button className="pbtn pbtn-danger">Danger</button>
        </div>
      </div>
    </div>
  );
}
