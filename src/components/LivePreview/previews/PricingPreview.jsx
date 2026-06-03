import './PricingPreview.css';

const TIERS = [
  {
    name: 'Free',
    price: '$0',
    period: '/ month',
    features: ['5 projects', '2 team members', 'Basic exports', 'Community support'],
    cta: 'Start Free',
    variant: 'outline',
  },
  {
    name: 'Pro',
    price: '$12',
    period: '/ month',
    features: ['Unlimited projects', '10 team members', 'All export formats', 'Priority support'],
    cta: 'Get Pro',
    variant: 'primary',
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    price: '$49',
    period: '/ month',
    features: ['Unlimited everything', 'Unlimited members', 'Custom integrations', 'Dedicated support'],
    cta: 'Contact Sales',
    variant: 'secondary',
  },
];

export default function PricingPreview() {
  return (
    <div className="pp-wrap">
      <div className="pp-header">
        <div className="pp-title">Simple, transparent pricing</div>
        <div className="pp-sub">Choose the plan that works for your team.</div>
      </div>
      <div className="pp-grid">
        {TIERS.map(tier => (
          <div key={tier.name} className={`pp-card pp-card--${tier.variant}`}>
            {tier.badge && <div className="pp-badge">{tier.badge}</div>}
            <div className="pp-tier">{tier.name}</div>
            <div className="pp-price-row">
              <span className="pp-price">{tier.price}</span>
              <span className="pp-period">{tier.period}</span>
            </div>
            <ul className="pp-features">
              {tier.features.map(f => (
                <li key={f} className="pp-feature">
                  <span className="pp-check">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <button className={`pp-cta pp-cta--${tier.variant}`}>{tier.cta}</button>
          </div>
        ))}
      </div>
    </div>
  );
}
