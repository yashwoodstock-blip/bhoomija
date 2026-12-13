/**
 * Prefixes root-relative paths with Astro's configured BASE_URL so links work
 * both at `/` (local preview / root domain) and at `/bhoomija/` (GitHub Pages).
 */
export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  const rawBase = import.meta.env.BASE_URL || '/';
  const cleanBase = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;
  if (!cleanBase) return path;
  if (path === cleanBase || path.startsWith(`${cleanBase}/`)) return path;
  return `${cleanBase}${path}`;
}
