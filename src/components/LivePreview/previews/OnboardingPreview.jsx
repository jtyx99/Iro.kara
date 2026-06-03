import './MobilePreview.css';

export default function OnboardingPreview() {
  return (
    <div className="pphone-frame">
      <div className="pphone-screen">
        <div className="pphone-status">
          <span className="pphone-status-time">9:41</span>
          <div className="pphone-status-icons">
            <div className="pphone-status-icon" />
            <div className="pphone-status-icon pphone-status-icon--med" />
            <div className="pphone-status-icon pphone-status-icon--sm pphone-status-icon--bright" />
          </div>
        </div>
        <div className="ponboard-body">
          {/* Illustration */}
          <div className="ponboard-illustration">
            <div className="ponboard-circle ponboard-circle--outer" />
            <div className="ponboard-circle ponboard-circle--mid" />
            <div className="ponboard-circle ponboard-circle--inner" />
          </div>
          {/* Copy */}
          <div className="ponboard-copy">
            <div className="ponboard-headline" />
            <div className="ponboard-headline ponboard-headline--short" />
            <div className="ponboard-sub" />
            <div className="ponboard-sub ponboard-sub--short" />
          </div>
          {/* Dots */}
          <div className="ponboard-dots">
            <div className="ponboard-dot ponboard-dot--active" />
            <div className="ponboard-dot" />
            <div className="ponboard-dot" />
          </div>
          {/* Buttons */}
          <button className="ponboard-btn-primary">Get Started</button>
          <button className="ponboard-btn-skip">Skip for now</button>
        </div>
      </div>
    </div>
  );
}
