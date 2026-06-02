import { usePalette } from '../../context/PaletteContext';
import './PaletteManager.css';

export default function PaletteManager() {
  const { state, dispatch, savedPalettes, deletePalette } = usePalette();

  if (savedPalettes.length === 0) return null;

  return (
    <section className="palette-manager">
      <h2 className="section-title">Saved Palettes</h2>
      <div className="palette-manager-list">
        {savedPalettes.map(palette => (
          <div
            key={palette.id}
            className={`palette-card ${state.activePalette.id === palette.id ? 'palette-card--active' : ''}`}
          >
            <button
              className="palette-card-body"
              onClick={() => dispatch({ type: 'SET_ACTIVE_PALETTE', palette })}
            >
              <div className="palette-card-swatches">
                {palette.colors.map((color, i) => (
                  <div key={i} className="palette-card-swatch" style={{ background: color }} />
                ))}
              </div>
              <span className="palette-card-name">{palette.name}</span>
            </button>
            <button
              className="palette-card-delete"
              onClick={() => deletePalette(palette.id)}
              title="Delete palette"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
