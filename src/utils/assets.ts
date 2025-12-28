export function asset(path: string) {
  const base = (import.meta as any).env?.BASE_URL || '/';
  const trimmed = path.replace(/^\//, '');
  return `${base}${trimmed}`;
}
