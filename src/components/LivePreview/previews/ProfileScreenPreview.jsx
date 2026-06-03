import './MobilePreview.css';

export default function ProfileScreenPreview() {
  return (
    <div className="pphone-frame">
      <div className="pphone-screen">
        <div className="pphone-status">
          <span className="pphone-status-time">9:41</span>
          <div className="pphone-status-icons">
            <div className="pphone-status-icon" />
            <div className="pphone-status-icon pphone-status-icon--med pphone-status-icon--bright" />
          </div>
        </div>
        {/* Cover */}
        <div className="pprofile-cover" />
        {/* Avatar */}
        <div className="pprofile-avatar-row">
          <div className="pprofile-avatar" />
          <button className="pprofile-follow-btn">Follow</button>
        </div>
        {/* Name + bio */}
        <div className="pprofile-info">
          <div className="pprofile-name" />
          <div className="pprofile-bio" />
          <div className="pprofile-bio pprofile-bio--short" />
        </div>
        {/* Stats */}
        <div className="pprofile-stats">
          {['142\nPosts','2.4k\nFollowers','380\nFollowing'].map((s, i) => (
            <div key={i} className="pprofile-stat">
              <div className="pprofile-stat-val">{s.split('\n')[0]}</div>
              <div className="pprofile-stat-lbl">{s.split('\n')[1]}</div>
            </div>
          ))}
        </div>
        {/* Grid thumbnails */}
        <div className="pprofile-grid">
          {[0,1,2,3,4,5].map(i => (
            <div key={i} className={`pprofile-thumb pprofile-thumb--${i % 3}`} />
          ))}
        </div>
        <div className="pphone-nav">
          {['Home','Search','Profile','Settings'].map((l, i) => (
            <div key={l} className="pphone-nav-item">
              <div className={`pphone-nav-icon ${i === 2 ? 'pphone-nav-icon--active' : ''}`} />
              <div className={`pphone-nav-label ${i === 2 ? 'pphone-nav-label--active' : ''}`}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
