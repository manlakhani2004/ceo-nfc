import { useMemo, useState } from 'react';
import { Check, Download, Share2 } from 'lucide-react';
import mark from '../assets/logo/qrious-mark.png';
import { getCardUrl } from '../data/company';
import { downloadQrPng, qrPath } from '../utils/generateQRCode';
import { shareCard } from '../utils/share';

/**
 * Compact "share this card" panel: a real, scannable QR code generated from the card's own URL,
 * with Download (PNG) and Share (Web Share API → copy-link fallback).
 */
export default function QRCodeSection() {
  const url = useMemo(() => getCardUrl(), []);
  const { size, d } = useMemo(() => qrPath(url), [url]);
  const [status, setStatus] = useState(''); // '' | 'copied' | 'failed'

  async function share() {
    const result = await shareCard();
    if (result === 'copied' || result === 'failed') {
      setStatus(result);
      setTimeout(() => setStatus(''), 2000);
    }
  }

  return (
    <div role="group" aria-labelledby="qr-heading" className="card mt-3 p-4">
      <div className="flex items-center gap-4">
        <div className="relative shrink-0 rounded-2xl border border-line bg-white p-2">
          <svg
            viewBox={`-1 -1 ${size + 2} ${size + 2}`}
            className="block h-[104px] w-[104px] min-[360px]:h-[116px] min-[360px]:w-[116px]"
            role="img"
            aria-label={`QR code that opens ${url}`}
            shapeRendering="crispEdges"
          >
            <rect x="-1" y="-1" width={size + 2} height={size + 2} fill="#fff" />
            <path d={d} fill="#303030" />
          </svg>
          <span className="absolute top-1/2 left-1/2 flex h-[22%] w-[22%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md bg-white p-0.5">
            <img src={mark} alt="" className="h-full w-full" />
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <h3 id="qr-heading" className="text-[15px] font-semibold text-ink">
            Share this card
          </h3>
          <p className="mt-0.5 text-[12.5px] leading-snug text-muted">Scan the code to open this digital card.</p>
          <p className="mt-1.5 truncate text-[12px] text-subtle" title={url}>
            {url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
          </p>
        </div>
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => downloadQrPng(url, mark)}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-line bg-white px-3 text-[13.5px] font-medium whitespace-nowrap text-ink transition hover:border-ink/30 active:scale-[0.97] motion-reduce:active:scale-100"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          Download QR
        </button>
        <button
          type="button"
          onClick={share}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-ink px-3 text-[13.5px] font-medium whitespace-nowrap text-white transition hover:bg-ink-deep active:scale-[0.97] motion-reduce:active:scale-100"
        >
          {status === 'copied' ? (
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span aria-live="polite">{status === 'copied' ? 'Link copied' : status === 'failed' ? 'Copy failed' : 'Share card'}</span>
        </button>
      </div>
    </div>
  );
}
