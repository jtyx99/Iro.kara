import { useState, useRef, useEffect } from 'react';
import { usePalette } from '../../context/PaletteContext';
import { useTheme, THEME_META } from '../../hooks/useTheme';
import './Toolbar.css';

export default function Toolbar() {
  const { state, dispatch, savedPalettes, savePalette, newEmptyPalette } = usePalette();
  const { theme, setTheme } = useTheme();
  const [themeOpen, setThemeOpen] = useState(false);
  const themeRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (themeRef.current && !themeRef.current.contains(e.target)) {
        setThemeOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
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
          <span className="toolbar-wordmark-kara">kara</span>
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
        <div className="toolbar-theme-dropdown" ref={themeRef}>
          <button
            className="btn btn-secondary toolbar-theme-btn"
            onClick={() => setThemeOpen(o => !o)}
            aria-haspopup="listbox"
            aria-expanded={themeOpen}
          >
            <span className="toolbar-theme-icon">{THEME_META[theme].icon}</span>
            <span className="toolbar-theme-label">{THEME_META[theme].label}</span>
            <span className="toolbar-theme-caret">▾</span>
          </button>
          {themeOpen && (
            <ul className="toolbar-theme-menu" role="listbox">
              {Object.entries(THEME_META).map(([key, { icon, label }]) => (
                <li
                  key={key}
                  role="option"
                  aria-selected={theme === key}
                  className={`toolbar-theme-option${theme === key ? ' toolbar-theme-option--active' : ''}`}
                  onClick={() => { setTheme(key); setThemeOpen(false); }}
                >
                  <span className="toolbar-theme-option-icon">{icon}</span>
                  {label}
                </li>
              ))}
            </ul>
          )}
        </div>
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
