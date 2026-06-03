import { useEffect, useRef } from 'react';
import { usePalette } from '../../context/PaletteContext';
import ColorSwatch from './ColorSwatch';
import ColorInputPanel from './ColorInputPanel';
import { generateRandom, generateGradient } from '../../utils/harmonyUtils';
import './PaletteEditor.css';

export default function PaletteEditor() {
  const { state, dispatch } = usePalette();
  const { activePalette, selectedColorIndex } = state;
  const colors = activePalette.colors;
  const atMax = colors.length >= 10;
  const canGradient = colors.length >= 3;

  function handleSwatchClick(index) {
    if (selectedColorIndex === index) {
      dispatch({ type: 'DESELECT_COLOR' });
    } else {
      dispatch({ type: 'SELECT_COLOR', index });
    }
  }

  function handleRandom() {
    dispatch({ type: 'SET_COLORS_BULK', colors: generateRandom(colors.length) });
  }

  // Keep a ref so the keydown listener always calls the latest handleRandom
  const handleRandomRef = useRef(handleRandom);
  useEffect(() => { handleRandomRef.current = handleRandom; });

  useEffect(() => {
    function onKeyDown(e) {
      const tag = e.target.tagName;
      if (e.code === 'Space' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) {
        e.preventDefault();
        handleRandomRef.current();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  function handleGradient() {
    const newColors = generateGradient(colors[0], colors[colors.length - 1], colors.length);
    dispatch({ type: 'SET_COLORS_BULK', colors: newColors });
  }

  return (
    <section className="palette-editor">
      <div className="palette-editor-header">
        <h2 className="section-title">Palette</h2>
        <span className="palette-count">{colors.length} / 10</span>
      </div>

      {/* Quick-action toolbar */}
      <div className="palette-toolbar">
        <button className="btn btn-outline btn-sm palette-toolbar-btn has-tooltip" onClick={handleRandom}>
          ✦ Random
          <span className="btn-tooltip">Randomise palette <kbd>Space</kbd></span>
        </button>
        <button
          className="btn btn-outline btn-sm palette-toolbar-btn"
          onClick={handleGradient}
          disabled={!canGradient}
          title={canGradient ? 'Fill middle colours as a gradient from A to B' : 'Need at least 3 colours'}
        >
          <span className="gradient-btn-swatch" style={{ background: colors[0] }} />
          →
          <span className="gradient-btn-swatch" style={{ background: colors[colors.length - 1] }} />
          Gradient
        </button>
      </div>

      <div className="swatches-row">
        {colors.map((color, i) => (
          <ColorSwatch
            key={i}
            color={color}
            index={i}
            isSelected={selectedColorIndex === i}
            onClick={handleSwatchClick}
            onRemove={index => dispatch({ type: 'REMOVE_COLOR', index })}
            canRemove={colors.length > 1}
            gradientAnchor={
              colors.length >= 2 && i === 0 ? 'start'
              : colors.length >= 2 && i === colors.length - 1 ? 'end'
              : null
            }
          />
        ))}
        <button
          className={`add-color-btn ${atMax ? 'add-color-btn--disabled' : ''}`}
          onClick={() => dispatch({ type: 'ADD_COLOR' })}
          disabled={atMax}
          title={atMax ? 'Maximum 10 colours' : 'Add colour'}
        >
          +
        </button>
      </div>

      <ColorInputPanel />
    </section>
  );
}
