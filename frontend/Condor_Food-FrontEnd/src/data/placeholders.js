// Generador de imágenes de marcador de posición SVG según los PDFs de DSY1104
// Figuras 1, 4, 5, 6, 7, 8, 9: placeholders grises tipo "40 x 40", "400 x 300", "1200 x 300", etc.

export function createPlaceholderSvg(width, height, text) {
  const label = text || `${width} x ${height}`;
  const fontSize = Math.max(12, Math.floor(Math.min(width, height) / 5));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect width="${width}" height="${height}" fill="#d1d5db"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#6b7280" font-family="Arial, Helvetica, sans-serif" font-weight="bold" font-size="${fontSize}">
      ${label}
    </text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const PLACEHOLDERS = {
  LOGO_40: createPlaceholderSvg(40, 40, '40 x 40'),
  ICON_100: createPlaceholderSvg(100, 100, '100 x 100'),
  CATEGORY_400_200: createPlaceholderSvg(400, 200, '400 x 200'),
  PRODUCT_400_300: createPlaceholderSvg(400, 300, '400 x 300'),
  BANNER_1200_300: createPlaceholderSvg(1200, 300, '1200 x 300'),
};
