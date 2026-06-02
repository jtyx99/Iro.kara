import './FormPreview.css';

export default function FormPreview() {
  return (
    <div className="preview-form-bg">
      <div className="preview-form">
        <div className="pform-title">Sign In</div>
        <div className="pform-field">
          <div className="pform-label" />
          <div className="pform-input pform-input--focused" />
        </div>
        <div className="pform-field">
          <div className="pform-label" />
          <div className="pform-input" />
        </div>
        <button className="pform-submit">Continue</button>
        <div className="pform-link" />
      </div>
    </div>
  );
}
