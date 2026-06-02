import html2canvas from 'html2canvas';
import { getContrastColor } from './colorUtils';

export function exportAsJSON(palette) {
  const data = {
    name: palette.name,
    colors: palette.colors,
    exported: new Date().toISOString(),
  };
  triggerDownload(
    JSON.stringify(data, null, 2),
    `${palette.name || 'palette'}.json`,
    'application/json'
  );
}

export function exportAsCSS(palette) {
  const semanticNames = ['primary', 'secondary', 'accent', 'background', 'surface', 'text', 'border'];
  const lines = [`:root {`];
  palette.colors.forEach((hex, i) => {
    lines.push(`  --color-${i + 1}: ${hex};`);
  });
  lines.push('');
  semanticNames.forEach((name, i) => {
    if (palette.colors[i]) {
      lines.push(`  --color-${name}: ${palette.colors[i]};`);
    }
  });
  lines.push(`}`);
  triggerDownload(lines.join('\n'), `${palette.name || 'palette'}.css`, 'text/css');
}

export async function exportAsPNG(palette) {
  const container = document.createElement('div');
  const blockWidth = Math.max(80, Math.floor(600 / palette.colors.length));
  container.style.cssText = `display:flex;width:${blockWidth * palette.colors.length}px;height:140px;position:absolute;left:-9999px;top:0;font-family:monospace`;
  palette.colors.forEach(hex => {
    const block = document.createElement('div');
    block.style.cssText = `flex:1;background:${hex};display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:10px;gap:4px`;
    const swatch = document.createElement('div');
    swatch.style.cssText = `width:36px;height:36px;border-radius:50%;background:${hex};border:2px solid rgba(255,255,255,0.4);margin-bottom:4px`;
    const label = document.createElement('span');
    label.textContent = hex.toUpperCase();
    label.style.cssText = `font-size:11px;color:${getContrastColor(hex)};font-weight:600;letter-spacing:0.05em`;
    block.appendChild(swatch);
    block.appendChild(label);
    container.appendChild(block);
  });
  document.body.appendChild(container);
  try {
    const canvas = await html2canvas(container, { scale: 2, logging: false });
    const link = document.createElement('a');
    link.download = `${palette.name || 'palette'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } finally {
    document.body.removeChild(container);
  }
}

export function copyHexList(colors) {
  const text = colors.join('\n');
  return navigator.clipboard.writeText(text);
}

function triggerDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = filename;
  link.href = url;
  link.click();
  URL.revokeObjectURL(url);
}
