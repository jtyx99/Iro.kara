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

// Dashboard
import DashboardPreview from './previews/DashboardPreview';
import KpiStripPreview from './previews/KpiStripPreview';
import LineChartPreview from './previews/LineChartPreview';
import DonutChartPreview from './previews/DonutChartPreview';
import ActivityFeedPreview from './previews/ActivityFeedPreview';
import SettingsPanelPreview from './previews/SettingsPanelPreview';

// Social
import SocialPreview from './previews/SocialPreview';
import StoryPreview from './previews/StoryPreview';
import TweetPreview from './previews/TweetPreview';
import EmailHeaderPreview from './previews/EmailHeaderPreview';
import ProductLaunchPreview from './previews/ProductLaunchPreview';
import EventInvitePreview from './previews/EventInvitePreview';

// Mobile App
import MobilePreview from './previews/MobilePreview';
import OnboardingPreview from './previews/OnboardingPreview';
import ProfileScreenPreview from './previews/ProfileScreenPreview';
import SettingsScreenPreview from './previews/SettingsScreenPreview';
import ProductDetailPreview from './previews/ProductDetailPreview';
import ChatPreview from './previews/ChatPreview';
import NotificationsPreview from './previews/NotificationsPreview';

import './LivePreview.css';

const SEMANTIC_NAMES = ['primary', 'secondary', 'accent', 'background', 'surface', 'text', 'border'];

function buildCSSVars(colors) {
  const vars = {};
  colors.forEach((hex, i) => { vars[`--color-${i + 1}`] = hex; });
  SEMANTIC_NAMES.forEach((name, i) => { if (colors[i]) vars[`--color-${name}`] = colors[i]; });
  return vars;
}

const TABS = [
  {
    key: 'ui', label: 'UI Components', switcher: 'chips',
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
    key: 'slides', label: 'Slide Deck', switcher: 'multi-chips',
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
    key: 'dashboard', label: 'Dashboard', switcher: 'multi-chips',
    previews: [
      { label: 'Overview',       component: DashboardPreview },
      { label: 'KPI Strip',      component: KpiStripPreview },
      { label: 'Line Chart',     component: LineChartPreview },
      { label: 'Donut Chart',    component: DonutChartPreview },
      { label: 'Activity Feed',  component: ActivityFeedPreview },
      { label: 'Settings Panel', component: SettingsPanelPreview },
    ],
  },
  {
    key: 'social', label: 'Social', switcher: 'multi-chips',
    previews: [
      { label: 'Post + Banner',    component: SocialPreview },
      { label: 'Story',            component: StoryPreview },
      { label: 'Tweet Card',       component: TweetPreview },
      { label: 'Email Header',     component: EmailHeaderPreview },
      { label: 'Product Launch',   component: ProductLaunchPreview },
      { label: 'Event Invite',     component: EventInvitePreview },
    ],
  },
  {
    key: 'mobile', label: 'Mobile App', switcher: 'multi-chips',
    previews: [
      { label: 'Home Screen',   component: MobilePreview },
      { label: 'Onboarding',    component: OnboardingPreview },
      { label: 'Profile',       component: ProfileScreenPreview },
      { label: 'Settings',      component: SettingsScreenPreview },
      { label: 'Product Detail',component: ProductDetailPreview },
      { label: 'Chat',          component: ChatPreview },
      { label: 'Notifications', component: NotificationsPreview },
    ],
  },
];

export default function LivePreview() {
  const { state } = usePalette();
  const [activeTab, setActiveTab] = useState('ui');
  // Single-select per tab (for 'chips')
  const [templateIndices, setTemplateIndices] = useState({});
  // Multi-select per tab (for 'multi-chips'): null = All, array of indices = subset
  const [multiSelections, setMultiSelections] = useState({});

  const cssVars = buildCSSVars(state.activePalette.colors);
  const tab = TABS.find(t => t.key === activeTab);

  // ── Single-select helpers ──
  const singleIdx = templateIndices[activeTab] ?? 0;

  // ── Multi-select helpers ──
  function isAllMode(tabKey) {
    return !multiSelections[tabKey];
  }

  function getMultiIndices(tabKey) {
    return multiSelections[tabKey] ?? [];
  }

  function isMultiSelected(tabKey, idx) {
    if (isAllMode(tabKey)) return false;
    return getMultiIndices(tabKey).includes(idx);
  }

  function toggleTemplate(tabKey, idx, total) {
    if (isAllMode(tabKey)) {
      // Leaving All mode — select only this chip
      setMultiSelections(prev => ({ ...prev, [tabKey]: [idx] }));
      return;
    }
    const current = getMultiIndices(tabKey);
    let next;
    if (current.includes(idx)) {
      next = current.filter(i => i !== idx);
      if (next.length === 0) next = null; // back to All
    } else {
      next = [...current, idx].sort((a, b) => a - b);
      if (next.length === total) next = null; // all picked = same as All
    }
    setMultiSelections(prev => ({ ...prev, [tabKey]: next }));
  }

  function selectAll(tabKey) {
    setMultiSelections(prev => ({ ...prev, [tabKey]: null }));
  }

  // Resolve which previews to render
  function getSelectedPreviews() {
    if (tab.switcher === 'chips') {
      return [{ ...tab.previews[singleIdx], key: singleIdx }];
    }
    if (tab.switcher === 'multi-chips') {
      if (isAllMode(activeTab)) {
        return tab.previews.map((p, i) => ({ ...p, key: i }));
      }
      return getMultiIndices(activeTab).map(i => ({ ...tab.previews[i], key: i }));
    }
    // No switcher — show all
    return tab.previews.map((p, i) => ({ ...p, key: i }));
  }

  const selectedPreviews = getSelectedPreviews();
  const isSingle = selectedPreviews.length === 1;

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

      {/* Single-select chip switcher */}
      {tab.switcher === 'chips' && (
        <div className="template-chips">
          {tab.previews.map((p, i) => (
            <button
              key={p.label}
              className={`template-chip ${singleIdx === i ? 'template-chip--active' : ''}`}
              onClick={() => setTemplateIndices(prev => ({ ...prev, [activeTab]: i }))}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      {/* Multi-select chip switcher */}
      {tab.switcher === 'multi-chips' && (
        <div className="template-chips">
          <button
            className={`template-chip template-chip--all ${isAllMode(activeTab) ? 'template-chip--active' : ''}`}
            onClick={() => selectAll(activeTab)}
          >
            All
          </button>
          {tab.previews.map((p, i) => (
            <button
              key={p.label}
              className={`template-chip ${isMultiSelected(activeTab, i) ? 'template-chip--active' : ''}`}
              onClick={() => toggleTemplate(activeTab, i, tab.previews.length)}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      {/* Preview grid */}
      <div
        className={`live-preview-wrapper ${isSingle ? 'live-preview-wrapper--single' : ''}`}
        style={cssVars}
      >
        {selectedPreviews.map(({ label, component: Component, key }) => (
          <div
            key={key}
            className={`preview-cell ${isSingle ? 'preview-cell--full' : ''}`}
          >
            {!isSingle && <span className="preview-cell-label">{label}</span>}
            <Component />
          </div>
        ))}
      </div>
    </aside>
  );
}
