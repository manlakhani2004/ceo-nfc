import QRCode from 'qrcode';

const COLORS = { dark: '#303030', light: '#FFFFFF' };

/** QR matrix as an SVG path (one 1×1 square per dark module). High error correction leaves room for the center mark. */
export function qrPath(text) {
  const { modules } = QRCode.create(text, { errorCorrectionLevel: 'H' });
  let d = '';
  for (let r = 0; r < modules.size; r++)
    for (let c = 0; c < modules.size; c++) if (modules.get(r, c)) d += `M${c} ${r}h1v1h-1z`;
  return { size: modules.size, d };
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Render a high-resolution PNG (with quiet zone and center logo) and download it. */
export async function downloadQrPng(text, logoSrc, filename = 'Rikin-Thakkar-QR.png') {
  const size = 1024;
  const canvas = document.createElement('canvas');
  await QRCode.toCanvas(canvas, text, {
    errorCorrectionLevel: 'H',
    margin: 4,
    width: size,
    color: COLORS,
  });
  if (logoSrc) {
    try {
      const ctx = canvas.getContext('2d');
      const logo = await loadImage(logoSrc);
      const box = size * 0.2;
      const pad = box * 0.14;
      const x = (size - box) / 2;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(x, x, box, box, box * 0.22);
      ctx.fill();
      ctx.drawImage(logo, x + pad, x + pad, box - pad * 2, box - pad * 2);
    } catch {
      /* logo is decorative — the plain QR is still valid */
    }
  }
  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
