export function canonicalFullName(value) {
  return typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '';
}

export function isValidFullName(value) {
  if (value.length < 5 || value.length > 120) return false;
  const parts = value.split(' ').filter(Boolean);
  return parts.length >= 2 && parts.every((part) => /[\p{L}]/u.test(part));
}

export function nameKey(value) {
  return value.normalize('NFKC').toLocaleLowerCase('es').replace(/\s+/g, ' ').trim();
}
