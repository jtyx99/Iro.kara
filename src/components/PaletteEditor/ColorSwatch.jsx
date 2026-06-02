import { getContrastColor } from '../../utils/colorUtils';
import './ColorSwatch.css';

export default function ColorSwatch({
  color, index, isSelected, onClick, onRemove, canRemove,
  gradientAnchor, // 'start' | 'end' | null
}) {
  const textColor = getContrastColor(color);

  return (
    <div
      className={`color-swatch ${isSelected ? 'color-swatch--selected' : ''}`}
      style={{ '--swatch-color': color }}
    >
      <button
        className="color-swatch-block"
        style={{ background: color }}
        onClick={() => onClick(index)}
        title={`Edit ${color}`}
      >
        {isSelected && (
          <span className="color-swatch-check" style={{ color: textColor }}>✓</span>
        )}
      </button>
      {gradientAnchor && (
        <span className={`color-swatch-anchor color-swatch-anchor--${gradientAnchor}`}>
          {gradientAnchor === 'start' ? 'A' : 'B'}
        </span>
      )}
      <span className="color-swatch-label">{color.toUpperCase()}</span>
      {canRemove && (
        <button
          className="color-swatch-remove"
          onClick={e => { e.stopPropagation(); onRemove(index); }}
          title="Remove colour"
        >
          ×
        </button>
      )}
    </div>
  );
}
