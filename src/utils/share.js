import { cardOwner, company, getCardUrl } from '../data/company';

/** Copy text, falling back to a hidden textarea where the Clipboard API is unavailable (e.g. plain http). */
export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy method */
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

/**
 * Share the digital card with the native share sheet, or copy its link.
 * @returns {Promise<'shared' | 'copied' | 'cancelled' | 'failed'>}
 */
export async function shareCard() {
  const url = getCardUrl();
  if (navigator.share) {
    try {
      await navigator.share({ title: cardOwner.fullName, text: company.intro, url });
      return 'shared';
    } catch (err) {
      if (err?.name === 'AbortError') return 'cancelled';
      /* share failed (e.g. not allowed) — fall back to copying */
    }
  }
  return (await copyText(url)) ? 'copied' : 'failed';
}
