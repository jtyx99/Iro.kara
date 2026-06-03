import './SocialPreview.css';

export default function EventInvitePreview() {
  return (
    <div className="psocial-event-wrap">
      {/* Date block */}
      <div className="psocial-event-date-block">
        <div className="psocial-event-month">JUL</div>
        <div className="psocial-event-day">24</div>
      </div>
      {/* Details */}
      <div className="psocial-event-details">
        <div className="psocial-event-tag">Design Conference</div>
        <div className="psocial-event-name">Design Thinking Summit 2025</div>
        <div className="psocial-event-meta">
          <span className="psocial-event-meta-item">🕙 10:00 AM – 5:00 PM</span>
          <span className="psocial-event-meta-item">📍 Singapore, Marina Bay</span>
        </div>
        <div className="psocial-event-avatars">
          {[0,1,2].map(i => <div key={i} className={`psocial-event-avatar psocial-event-avatar--${i}`} />)}
          <div className="psocial-event-more">+240 attending</div>
        </div>
        <button className="psocial-event-rsvp">RSVP Now →</button>
      </div>
    </div>
  );
}
