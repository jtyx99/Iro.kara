import { useState } from 'react';
import { usePalette } from '../../context/PaletteContext';
import CardPreview from './previews/CardPreview';
import ButtonSetPreview from './previews/ButtonSetPreview';
import TypographyPreview from './previews/TypographyPreview';
import FormPreview from './previews/FormPreview';
import SlidePreview from './previews/SlidePreview';
import DashboardPreview from './previews/DashboardPreview';
import SocialPreview from './previews/SocialPreview';
import MobilePreview from './previews/MobilePreview';
import './LivePreview.css';

const SEMANTIC_NAMES = ['primary', 'secondary', 'accent', 'background', 'surface', 'text', 'border'];

function buildCSSVars(colors) {
  const vars = {};
  colors.forEach((hex, i) => {
    vars[`--color-${i + 1}`] = hex;
  });
  SEMANTIC_NAMES.forEach((name, i) => {
    if (colors[i]) vars[`--color-${name}`] = colors[i];
  });
  return vars;
}

const TABS = [
  {
    key: 'ui',
    label: 'UI Components',
    previews: [
      { label: 'Profile Card', component: CardPreview },
      { label: 'Buttons', component: ButtonSetPreview },
      { label: 'Typography', component: TypographyPreview },
      { label: 'Form', component: FormPreview },
    ],
  },
  {
    key: 'slides',
    label: 'Slide Deck',
    previews: [
      { label: 'Slides', component: SlidePreview },
    ],
  },
  {
    key: 'dashboard',
    label: 'Dashboard',
    previews: [
      { label: 'Analytics', component: DashboardPreview },
    ],
  },
  {
    key: 'social',
    label: 'Social',
    previews: [
      { label: 'Marketing', component: SocialPreview },
    ],
  },
  {
    key: 'mobile',
    label: 'Mobile App',
    previews: [
      { label: 'App Screen', component: MobilePreview },
    ],
  },
];

export default function LivePreview() {
  const { state } = usePalette();
  const [activeTab, setActiveTab] = useState('ui');
  const cssVars = buildCSSVars(state.activePalette.colors);

  const tab = TABS.find(t => t.key === activeTab);

  return (
    <aside className="live-preview">
      <div className="live-preview-header">
        <h2 className="section-title">Live Preview</h2>
      </div>

      <div className="live-preview-tabs">
        {TABS.map(t => (
          <button
            key={t.key}
            className={`live-preview-tab ${activeTab === t.key ? 'live-preview-tab--active' : ''}`}
            onClick={() => setActiveTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="live-preview-wrapper" style={cssVars}>
        {tab.previews.map(({ label, component: Component }) => (
          <div
            key={label}
            className={`preview-cell ${tab.previews.length === 1 ? 'preview-cell--full' : ''}`}
          >
            <span className="preview-cell-label">{label}</span>
            <Component />
          </div>
        ))}
      </div>
    </aside>
  );
}
