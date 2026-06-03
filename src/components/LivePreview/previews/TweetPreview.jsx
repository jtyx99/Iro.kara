import './SocialPreview.css';

export default function TweetPreview() {
  return (
    <div className="psocial-tweet-wrap">
      {/* Author row */}
      <div className="psocial-tweet-author">
        <div className="psocial-tweet-avatar" />
        <div className="psocial-tweet-meta">
          <div className="psocial-tweet-name">Iro.kara Studio</div>
          <div className="psocial-tweet-handle">@irokara · 2h</div>
        </div>
        <div className="psocial-tweet-logo">𝕏</div>
      </div>
      {/* Tweet text */}
      <div className="psocial-tweet-text">
        Just dropped a new colour palette tool 🎨 Build, harmonise, and export your palettes in seconds. Try it free →
      </div>
      {/* Card embed */}
      <div className="psocial-tweet-card">
        <div className="psocial-tweet-card-img" />
        <div className="psocial-tweet-card-body">
          <div className="psocial-tweet-card-title" />
          <div className="psocial-tweet-card-url">iro.kara</div>
        </div>
      </div>
      {/* Engagement */}
      <div className="psocial-tweet-stats">
        <span className="psocial-tweet-stat">💬 48</span>
        <span className="psocial-tweet-stat">🔁 124</span>
        <span className="psocial-tweet-stat psocial-tweet-stat--liked">♥ 831</span>
        <span className="psocial-tweet-stat">↗ Share</span>
      </div>
    </div>
  );
}
