import { useState } from 'react';
import { usePalette } from '../../context/PaletteContext';
import './Toolbar.css';

export default function Toolbar() {
  const { state, dispatch, savedPalettes, savePalette, newEmptyPalette } = usePalette();
  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [saved, setSaved] = useState(false);

  function handleNameClick() {
    setNameInput(state.activePalette.name);
    setEditing(true);
  }

  function handleNameBlur() {
    dispatch({ type: 'RENAME_PALETTE', name: nameInput.trim() || 'Untitled Palette' });
    setEditing(false);
  }

  function handleSave() {
    savePalette();
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <header className="toolbar">
      <div className="toolbar-brand">
        <span className="toolbar-kanji" aria-hidden="true">色</span>
        <div className="toolbar-wordmark">
          <span className="toolbar-wordmark-iro">Iro</span>
          <span className="toolbar-wordmark-dot">.</span>
          <ruby className="toolbar-wordmark-kara">
            kara<rt>カラ</rt>
          </ruby>
        </div>
      </div>

      <div className="toolbar-center">
        {editing ? (
          <input
            className="toolbar-name-input"
            value={nameInput}
            onChange={e => setNameInput(e.target.value)}
            onBlur={handleNameBlur}
            onKeyDown={e => {
              if (e.key === 'Enter') handleNameBlur();
              if (e.key === 'Escape') setEditing(false);
            }}
            autoFocus
          />
        ) : (
          <button className="toolbar-name-btn" onClick={handleNameClick} title="Click to rename">
            {state.activePalette.name}
            <span className="toolbar-name-edit-icon">✎</span>
          </button>
        )}
      </div>

      <div className="toolbar-actions">
        {savedPalettes.length > 0 && (
          <select
            className="toolbar-select"
            value=""
            onChange={e => {
              const p = savedPalettes.find(p => p.id === e.target.value);
              if (p) dispatch({ type: 'SET_ACTIVE_PALETTE', palette: p });
            }}
          >
            <option value="" disabled>Load saved…</option>
            {savedPalettes.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        )}
        <button className="btn btn-secondary" onClick={newEmptyPalette}>New</button>
        <button
          className={`btn btn-primary ${saved ? 'btn-success' : ''}`}
          onClick={handleSave}
        >
          {saved ? '✓ Saved' : 'Save Palette'}
        </button>
      </div>
    </header>
  );
}
