/** Remove acentos e coloca em minúsculas, para comparar textos. */
export function normalize(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function slugify(value: string): string {
  return normalize(value)
    .replace(/\+/g, 'p')
    .replace(/#/g, 'sharp')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface FuzzyResult {
  score: number;
  /** Posições (no texto original) dos caracteres que casaram. */
  indices: number[];
}

/**
 * Busca aproximada (fuzzy) ao estilo de paletas de comando:
 * os caracteres da consulta precisam aparecer em ordem no texto.
 * A pontuação favorece sequências contíguas, início de palavras e trechos exatos.
 */
export function fuzzyMatch(query: string, text: string): FuzzyResult | null {
  const q = normalize(query.trim());
  if (!q) return { score: 0, indices: [] };
  const t = normalize(text);

  // Trecho exato: melhor caso
  const exact = t.indexOf(q);
  if (exact !== -1) {
    const wordStart = exact === 0 || /[\s:/(&-]/.test(t[exact - 1]);
    return {
      score: 1000 - exact + (wordStart ? 200 : 0) + q.length * 10,
      indices: Array.from({ length: q.length }, (_, i) => exact + i),
    };
  }

  // Busca por termos: todos precisam aparecer em algum lugar
  const terms = q.split(/\s+/).filter(Boolean);
  if (terms.length > 1) {
    const indices: number[] = [];
    let score = 500;
    for (const term of terms) {
      const at = t.indexOf(term);
      if (at === -1) {
        indices.length = 0;
        score = -1;
        break;
      }
      for (let i = 0; i < term.length; i++) indices.push(at + i);
      score -= at;
    }
    if (score > 0) return { score, indices: indices.sort((a, b) => a - b) };
  }

  // Subsequência
  const indices: number[] = [];
  let score = 0;
  let ti = 0;
  let prev = -2;
  for (const ch of q) {
    if (ch === ' ') continue;
    const found = t.indexOf(ch, ti);
    if (found === -1) return null;
    indices.push(found);
    if (found === prev + 1) score += 8;
    if (found === 0 || /[\s:/(&-]/.test(t[found - 1])) score += 6;
    score -= Math.min(found - ti, 6);
    prev = found;
    ti = found + 1;
  }
  return score > -q.length * 3 ? { score, indices } : null;
}

export interface TextSegment {
  text: string;
  match: boolean;
}

/** Divide o texto em trechos marcados/não marcados, para destacar sem innerHTML. */
export function segmentsFromIndices(text: string, indices: readonly number[]): TextSegment[] {
  if (!indices.length) return [{ text, match: false }];
  const set = new Set(indices);
  const out: TextSegment[] = [];
  for (let i = 0; i < text.length; i++) {
    const match = set.has(i);
    const last = out[out.length - 1];
    if (last && last.match === match) last.text += text[i];
    else out.push({ text: text[i], match });
  }
  return out;
}
