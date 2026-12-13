import { withBase } from './url';

export interface GlossaryLinkRule {
  pattern: RegExp;
  termId: string;
  label: string;
}

const RULES: GlossaryLinkRule[] = [
  { pattern: /\bitihasa\b/i, termId: 'term-itihasa', label: 'itihasa' },
  { pattern: /\bChhaya Sita\b/i, termId: 'term-chhaya-sita', label: 'Chhaya Sita' },
  { pattern: /\bRama Rajya\b/i, termId: 'term-rama-rajya', label: 'Rama Rajya' },
  { pattern: /\bUttara Kanda\b/i, termId: 'term-uttara-kanda', label: 'Uttara Kanda' },
  { pattern: /\bBhoomija\b/, termId: 'term-bhoomija', label: 'Bhoomija' },
  { pattern: /\bayonija\b/i, termId: 'term-ayonija', label: 'ayonija' },
  { pattern: /\blila\b/i, termId: 'term-lila', label: 'lila' },
  { pattern: /\bdharma\b/i, termId: 'term-dharma', label: 'dharma' },
  { pattern: /\btilaka\b/i, termId: 'term-tilaka', label: 'tilaka' },
  { pattern: /\bsindoor\b/i, termId: 'term-sindoor', label: 'sindoor' },
  { pattern: /\bvatsalya\b/i, termId: 'term-vatsalya', label: 'vatsalya' },
  { pattern: /\bdevara\b/i, termId: 'term-devara', label: 'devara' },
  { pattern: /\bjivanmukta\b/i, termId: 'term-jivanmukta', label: 'jivanmukta' },
  { pattern: /\bPrakriti\b/, termId: 'term-prakriti', label: 'Prakriti' },
  { pattern: /\bsvayamvara\b/i, termId: 'term-svayamvara', label: 'svayamvara' },
  { pattern: /\bkusha\b/i, termId: 'term-kusha', label: 'kusha' },
  { pattern: /\bashram\b/i, termId: 'term-ashram', label: 'ashram' },
  { pattern: /\bvanaras?\b/i, termId: 'term-vanara', label: 'vanara' },
  { pattern: /\brakshasis?\b/i, termId: 'term-rakshasi', label: 'rakshasi' },
  { pattern: /\bSandhya\b/, termId: 'term-sandhya', label: 'Sandhya' },
  { pattern: /\bPushpaka\b/, termId: 'term-pushpaka', label: 'Pushpaka' },
  { pattern: /\bacharya\b/i, termId: 'term-acharya', label: 'acharya' }
];

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Links the first occurrence of Sanskrit terms in a paragraph to the Glossary,
 * returning safe escaped HTML.
 */
export function linkGlossaryTerms(text: string, linkedInScope = new Set<string>()): string {
  type MatchHit = { index: number; length: number; matched: string; termId: string };
  const hits: MatchHit[] = [];

  for (const rule of RULES) {
    if (linkedInScope.has(rule.termId)) continue;
    const m = rule.pattern.exec(text);
    if (m && m.index !== undefined) {
      hits.push({
        index: m.index,
        length: m[0].length,
        matched: m[0],
        termId: rule.termId,
      });
    }
  }

  hits.sort((a, b) => a.index - b.index);

  // Keep only non-overlapping hits and mark first occurrence per termId
  const accepted: MatchHit[] = [];
  let cursor = 0;
  for (const h of hits) {
    if (h.index < cursor) continue;
    if (linkedInScope.has(h.termId)) continue;
    linkedInScope.add(h.termId);
    accepted.push(h);
    cursor = h.index + h.length;
  }

  if (accepted.length === 0) {
    return escapeHtml(text);
  }

  let out = '';
  let pos = 0;
  for (const h of accepted) {
    if (h.index > pos) {
      out += escapeHtml(text.slice(pos, h.index));
    }
    out += `<a class="term-link" href="${withBase(`/glossary/#${h.termId}`)}" title="See meaning in Glossary">${escapeHtml(h.matched)}</a>`;
    pos = h.index + h.length;
  }
  if (pos < text.length) {
    out += escapeHtml(text.slice(pos));
  }
  return out;
}
