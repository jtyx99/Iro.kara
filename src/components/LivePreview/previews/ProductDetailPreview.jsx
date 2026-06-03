import './MobilePreview.css';

export default function ProductDetailPreview() {
  return (
    <div className="pphone-frame">
      <div className="pphone-screen">
        <div className="pphone-status">
          <span className="pphone-status-time">9:41</span>
          <div className="pphone-status-icons">
            <div className="pphone-status-icon pphone-status-icon--bright" />
          </div>
        </div>
        <div className="pprod-image-area">
          <div className="pprod-back">←</div>
          <div className="pprod-wishlist">♡</div>
        </div>
        <div className="pprod-body">
          <div className="pprod-tag">New Arrival</div>
          <div className="pprod-name" />
          <div className="pprod-name pprod-name--short" />
          <div className="pprod-rating">
            {'★★★★☆'} <span className="pprod-review-count">(128)</span>
          </div>
          <div className="pprod-price-row">
            <div className="pprod-price">$49.00</div>
            <div className="pprod-old-price">$79.00</div>
            <div className="pprod-discount">-38%</div>
          </div>
          <div className="pprod-section-label">Colour</div>
          <div className="pprod-swatches">
            {[0,1,2,3].map(i => (
              <div key={i} className={`pprod-swatch pprod-swatch--${i} ${i === 0 ? 'pprod-swatch--selected' : ''}`} />
            ))}
          </div>
        </div>
        <div className="pprod-cart-bar">
          <div className="pprod-qty">
            <span>−</span><span>1</span><span>+</span>
          </div>
          <button className="pprod-add-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
