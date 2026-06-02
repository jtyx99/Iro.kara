import { useState, useRef } from 'react';
import { getPaletteSync } from 'colorthief';
import { usePalette } from '../../context/PaletteContext';
import './ImageUpload.css';

export default function ImageUpload() {
  const { state, dispatch } = usePalette();
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef();

  function processFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      setError('Please upload an image file.');
      return;
    }
    setError(null);
    setLoading(true);
    const url = URL.createObjectURL(file);
    setPreview(url);
    const img = new Image();
    img.onload = () => {
      try {
        const count = Math.max(2, state.activePalette.colors.length);
        const palette = getPaletteSync(img, count);
        const hexColors = palette.map(c => c.hex());
        dispatch({ type: 'SET_COLORS_BULK', colors: hexColors });
      } catch (e) {
        setError('Could not extract colours from this image.');
      } finally {
        setLoading(false);
      }
    };
    img.onerror = () => {
      setError('Failed to load image.');
      setLoading(false);
    };
    img.crossOrigin = 'anonymous';
    img.src = url;
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    processFile(e.dataTransfer.files[0]);
  }

  function handleChange(e) {
    processFile(e.target.files[0]);
  }

  return (
    <section className="image-upload">
      <h2 className="section-title">Extract from Image</h2>
      <div
        className={`drop-zone ${dragging ? 'drop-zone--active' : ''} ${preview ? 'drop-zone--has-image' : ''}`}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
      >
        {preview ? (
          <img src={preview} className="drop-zone-preview" alt="Uploaded" />
        ) : (
          <div className="drop-zone-placeholder">
            <span className="drop-zone-icon">🖼</span>
            <span className="drop-zone-text">Drop an image or click to browse</span>
            <span className="drop-zone-hint">Extracts colours matching your palette size</span>
          </div>
        )}
        {loading && <div className="drop-zone-overlay">Extracting…</div>}
      </div>
      {error && <p className="upload-error">{error}</p>}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="visually-hidden"
        onChange={handleChange}
      />
    </section>
  );
}
