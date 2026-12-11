/**
 * Privacy-conscious, cookie-free referral & interaction tracking.
 * Recognises organic and AI search referrals (Google, Bing, ChatGPT, Perplexity,
 * Gemini, Copilot, Apple) and dispatches lightweight CustomEvents without storing
 * cookies or personal data.
 */

export type ReferralSource =
  | 'google'
  | 'bing'
  | 'chatgpt'
  | 'perplexity'
  | 'gemini'
  | 'copilot'
  | 'apple'
  | 'direct'
  | 'other';

export interface InteractionEventDetail {
  event: 'page_view' | 'tel_click' | 'directions_click' | 'lookbook_copy_link';
  path: string;
  referralSource: ReferralSource;
  label?: string;
}

export function detectReferralSource(): ReferralSource {
  if (typeof window === 'undefined') return 'direct';
  const params = new URLSearchParams(window.location.search);
  const utm = (params.get('utm_source') || '').toLowerCase();
  const ref = (document.referrer || '').toLowerCase();
  const combined = `${utm} ${ref}`;

  if (!utm && !ref) return 'direct';
  if (combined.includes('chatgpt') || combined.includes('openai')) return 'chatgpt';
  if (combined.includes('perplexity')) return 'perplexity';
  if (combined.includes('gemini')) return 'gemini';
  if (combined.includes('copilot')) return 'copilot';
  if (combined.includes('google.')) return 'google';
  if (combined.includes('bing.')) return 'bing';
  if (combined.includes('apple.')) return 'apple';
  return 'other';
}

export function trackInteraction(
  event: InteractionEventDetail['event'],
  label?: string
): void {
  if (typeof window === 'undefined') return;
  const detail: InteractionEventDetail = {
    event,
    path: window.location.pathname,
    referralSource: detectReferralSource(),
    label,
  };
  window.dispatchEvent(new CustomEvent('restyle:analytics', { detail }));
}
