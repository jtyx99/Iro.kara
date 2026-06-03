import './SocialPreview.css';

export default function StoryPreview() {
  return (
    <div className="psocial-story">
      {/* Progress bars */}
      <div className="psocial-story-progress">
        <div className="psocial-story-bar psocial-story-bar--done" />
        <div className="psocial-story-bar psocial-story-bar--active" />
        <div className="psocial-story-bar" />
      </div>
      {/* Author */}
      <div className="psocial-story-author">
        <div className="psocial-story-avatar" />
        <div className="psocial-story-handle">@iro.kara</div>
        <div className="psocial-story-time">now</div>
      </div>
      {/* Centre content */}
      <div className="psocial-story-body">
        <div className="psocial-story-eyebrow">New Palette Drop</div>
        <div className="psocial-story-headline">Sunset<br />Gradient</div>
        <div className="psocial-story-sub">Available in all export formats</div>
      </div>
      {/* CTA swipe */}
      <div className="psocial-story-swipe">
        <div className="psocial-story-swipe-arrow">↑</div>
        <div className="psocial-story-swipe-label">Swipe up to explore</div>
      </div>
    </div>
  );
}
