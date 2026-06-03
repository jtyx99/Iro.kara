import { useState } from 'react';
import { usePalette } from '../../context/PaletteContext';

// UI Components
import CardPreview from './previews/CardPreview';
import ButtonSetPreview from './previews/ButtonSetPreview';
import TypographyPreview from './previews/TypographyPreview';
import FormPreview from './previews/FormPreview';
import NavBarPreview from './previews/NavBarPreview';
import PricingPreview from './previews/PricingPreview';
import AlertPreview from './previews/AlertPreview';
import DataTablePreview from './previews/DataTablePreview';

// Slide Deck
import SlidePreview from './previews/SlidePreview';
import SlideStatsPreview from './previews/SlideStatsPreview';
import SlideQuotePreview from './previews/SlideQuotePreview';
import SlideTwoColPreview from './previews/SlideTwoColPreview';
import SlideDividerPreview from './previews/SlideDividerPreview';
import SlideTimelinePreview from './previews/SlideTimelinePreview';

// Other tabs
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
    switcher: 'chips',
    previews: [
      { label: 'Profile Card', component: CardPreview },
      { label: 'Buttons',      component: ButtonSetPreview },
      { label: 'Typography',   component: TypographyPreview },
      { label: 'Form',         component: FormPreview },
      { label: 'Nav Bar',      component: NavBarPreview },
      { label: 'Pricing',      component: PricingPreview },
      { label: 'Alerts',       component: AlertPreview },
      { label: 'Data Table',   component: DataTablePreview },
    ],
  },
  {
    key: 'slides',
    label: 'Slide Deck',
    switcher: 'arrows',
    previews: [
      { label: 'Title + Content', component: SlidePreview },
      { label: 'Stats',           component: SlideStatsPreview },
      { label: 'Quote',           component: SlideQuotePreview },
      { label: 'Two Columns',     component: SlideTwoColPreview },
      { label: 'Section Divider', component: SlideDividerPreview },
      { label: 'Timeline',        component: SlideTimelinePreview },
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
  const [templateIndices, setTemplateIndices] = useState({});
  const cssVars = buildCSSVars(state.activePalette.colors);

  const tab = TABS.find(t => t.key === activeTab);
  const templateIdx = templateIndices[activeTab] ?? 0;
  const activeTemplate = tab.previews[templateIdx];

  function setTemplateIdx(tabKey, idx) {
    setTemplateIndices(prev => ({ ...prev, [tabKey]: idx }));
  }

  function prevTemplate() {
    setTemplateIdx(activeTab, (templateIdx - 1 + tab.previews.length) % tab.previews.length);
  }

  function nextTemplate() {
    setTemplateIdx(activeTab, (templateIdx + 1) % tab.previews.length);
  }

  const hasSwitcher = !!tab.switcher;

  return (
    <aside className="live-preview">
      <div className="live-preview-header">
        <h2 className="section-title">Live Preview</h2>
      </div>

      {/* Main tab bar */}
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

      {/* Template switcher — chips */}
      {tab.switcher === 'chips' && (
        <div className="template-chips">
          {tab.previews.map((p, i) => (
            <button
              key={p.label}
              className={`template-chip ${templateIdx === i ? 'template-chip--active' : ''}`}
              onClick={() => setTemplateIdx(activeTab, i)}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      {/* Template switcher — arrows */}
      {tab.switcher === 'arrows' && (
        <div className="template-arrows">
          <button className="template-arrow-btn" onClick={prevTemplate}>◀</button>
          <span className="template-arrow-label">
            <span className="template-arrow-count">{templateIdx + 1} / {tab.previews.length}</span>
            <span className="template-arrow-name">{activeTemplate.label}</span>
          </span>
          <button className="template-arrow-btn" onClick={nextTemplate}>▶</button>
        </div>
      )}

      {/* Preview area */}
      <div className="live-preview-wrapper" style={cssVars}>
        {hasSwitcher ? (
          <div className="preview-cell preview-cell--full">
            <activeTemplate.component />
          </div>
        ) : (
          tab.previews.map(({ label, component: Component }) => (
            <div
              key={label}
              className={`preview-cell ${tab.previews.length === 1 ? 'preview-cell--full' : ''}`}
            >
              <span className="preview-cell-label">{label}</span>
              <Component />
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
