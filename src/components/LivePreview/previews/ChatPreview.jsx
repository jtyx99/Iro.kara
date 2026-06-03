import './MobilePreview.css';

const MESSAGES = [
  { from: 'them', text: 'Hey! Just saw the new palette 🎨' },
  { from: 'me',   text: 'The Sunset Gradient one? I love it!' },
  { from: 'them', text: 'Yes! The colours work so well together.' },
  { from: 'me',   text: 'Exported it as CSS already 🙌' },
];

export default function ChatPreview() {
  return (
    <div className="pphone-frame">
      <div className="pphone-screen">
        <div className="pphone-status">
          <span className="pphone-status-time">9:41</span>
          <div className="pphone-status-icons">
            <div className="pphone-status-icon pphone-status-icon--bright" />
          </div>
        </div>
        {/* Chat header */}
        <div className="pchat-header">
          <div className="pchat-back">←</div>
          <div className="pchat-avatar" />
          <div className="pchat-meta">
            <div className="pchat-name">Alice Chen</div>
            <div className="pchat-status">Online</div>
          </div>
          <div className="pchat-call">📞</div>
        </div>
        {/* Messages */}
        <div className="pchat-messages">
          {MESSAGES.map((m, i) => (
            <div key={i} className={`pchat-bubble-row pchat-bubble-row--${m.from}`}>
              {m.from === 'them' && <div className="pchat-avatar-sm" />}
              <div className={`pchat-bubble pchat-bubble--${m.from}`}>{m.text}</div>
            </div>
          ))}
          <div className="pchat-timestamp">Today · 10:24 AM</div>
        </div>
        {/* Input bar */}
        <div className="pchat-input-bar">
          <div className="pchat-input-field">
            <div className="pchat-input-placeholder" />
          </div>
          <button className="pchat-send-btn">↑</button>
        </div>
      </div>
    </div>
  );
}
