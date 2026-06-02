import { useState, useEffect } from 'react';
import { HexColorPicker } from 'react-colorful';
import { usePalette } from '../../context/PaletteContext';
import { isValidHex } from '../../utils/colorUtils';
import { generateHarmony, HARMONY_MODE_LABELS, HARMONY_MODE_DESCRIPTIONS } from '../../utils/harmonyUtils';
import './ColorInputPanel.css';

export default function ColorInputPanel() {
  const { state, dispatch } = usePalette();
  const { activePalette, selectedColorIndex } = state;

  const color = selectedColorIndex !== null ? activePalette.colors[selectedColorIndex] : null;
  const [hexInput, setHexInput] = useState(color || '');
  const [harmonyMode, setHarmonyMode] = useState('analogous');

  useEffect(() => {
    setHexInput(color || '');
  }, [color]);

  if (selectedColorIndex === null) return null;

  function handlePickerChange(hex) {
    dispatch({ type: 'SET_COLOR', index: selectedColorIndex, hex });
  }

  function handleHexInput(e) {
    const val = e.target.value;
    setHexInput(val);
    const normalized = val.startsWith('#') ? val : '#' + val;
    if (isValidHex(normalized)) {
      dispatch({ type: 'SET_COLOR', index: selectedColorIndex, hex: normalized });
    }
  }

  function handleHarmony() {
    const newColors = generateHarmony(color, activePalette.colors.length, harmonyMode);
    dispatch({ type: 'SET_COLORS_BULK', colors: newColors });
  }

  return (
    <div className="color-input-panel">
      <div className="color-input-panel-header">
        <span className="color-input-panel-label">Editing colour {selectedColorIndex + 1}</span>
        <button className="color-input-panel-close" onClick={() => dispatch({ type: 'DESELECT_COLOR' })}>✕</button>
      </div>

      <HexColorPicker color={color} onChange={handlePickerChange} />

      <div className="hex-input-row">
        <span className="hex-prefix">#</span>
        <input
          className="hex-input"
          value={hexInput.replace('#', '')}
          onChange={handleHexInput}
          maxLength={6}
          placeholder="3B82F6"
          spellCheck={false}
        />
      </div>

      <div className="harmony-row">
        <select
          className="harmony-select"
          value={harmonyMode}
          onChange={e => setHarmonyMode(e.target.value)}
        >
          {Object.entries(HARMONY_MODE_LABELS).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
        <button className="btn btn-secondary btn-sm" onClick={handleHarmony} title="Generate harmony from this colour">
          Harmonise
        </button>
      </div>
      <p className="harmony-description">{HARMONY_MODE_DESCRIPTIONS[harmonyMode]}</p>

    </div>
  );
}
