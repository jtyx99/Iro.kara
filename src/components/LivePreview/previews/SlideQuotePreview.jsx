import './SlidePreview.css';

export default function SlideQuotePreview() {
  return (
    <div className="pslide pslide--quote">
      <div className="pslide-quote-mark">"</div>
      <div className="pslide-quote-body">
        <div className="pslide-quote-line pslide-quote-line--wide" />
        <div className="pslide-quote-line pslide-quote-line--full" />
        <div className="pslide-quote-line pslide-quote-line--mid" />
      </div>
      <div className="pslide-quote-attribution">
        <div className="pslide-quote-avatar" />
        <div>
          <div className="pslide-quote-name">Sarah Johnson</div>
          <div className="pslide-quote-role">CPO, Acme Corp</div>
        </div>
      </div>
    </div>
  );
}
