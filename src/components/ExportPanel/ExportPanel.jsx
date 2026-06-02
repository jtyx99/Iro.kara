import { useState } from 'react';
import { usePalette } from '../../context/PaletteContext';
import { exportAsJSON, exportAsCSS, exportAsPNG, copyHexList } from '../../utils/exportUtils';
import './ExportPanel.css';

const TABS = [
  { key: 'copy', label: 'Copy Hex' },
  { key: 'json', label: 'JSON' },
  { key: 'css', label: 'CSS Vars' },
  { key: 'png', label: 'PNG Swatch' },
];

export default function ExportPanel() {
  const { state } = usePalette();
  const { activePalette } = state;
  const [activeTab, setActiveTab] = useState('copy');
  const [feedback, setFeedback] = useState('');

  function flash(msg) {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 2000);
  }

  async function handleAction() {
    try {
      switch (activeTab) {
        case 'copy':
          await copyHexList(activePalette.colors);
          flash('Copied to clipboard!');
          break;
        case 'json':
          exportAsJSON(activePalette);
          flash('JSON downloaded!');
          break;
        case 'css':
          exportAsCSS(activePalette);
          flash('CSS downloaded!');
          break;
        case 'png':
          await exportAsPNG(activePalette);
          flash('PNG downloaded!');
          break;
      }
    } catch {
      flash('Action failed. Try again.');
    }
  }

  const previews = {
    copy: activePalette.colors.join('\n'),
    json: JSON.stringify({ name: activePalette.name, colors: activePalette.colors }, null, 2),
    css: `:root {\n${activePalette.colors.map((c, i) => `  --color-${i + 1}: ${c};`).join('\n')}\n}`,
    png: null,
  };

  const actions = {
    copy: 'Copy to Clipboard',
    json: 'Download JSON',
    css: 'Download CSS',
    png: 'Download PNG',
  };

  return (
    <section className="export-panel">
      <h2 className="section-title">Export</h2>
      <div className="export-tabs">
        {TABS.map(tab => (
          <button
            key={tab.key}
            className={`export-tab ${activeTab === tab.key ? 'export-tab--active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'png' ? (
        <div className="export-png-preview">
          {activePalette.colors.map((color, i) => (
            <div key={i} className="export-png-swatch" style={{ background: color }} />
          ))}
        </div>
      ) : (
        <pre className="export-preview">{previews[activeTab]}</pre>
      )}

      <button className="btn btn-primary" onClick={handleAction}>
        {feedback || actions[activeTab]}
      </button>
    </section>
  );
}
