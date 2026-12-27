// Reads "1,234.56", "1.234,56", "1234,56" and "1 234". A lone separator with
// exactly three digits after it counts as a thousands separator.
export function num(value: unknown): number {
  let s = String(value ?? '').replace(/[^\d.,-]/g, '');
  const dot = s.lastIndexOf('.'), comma = s.lastIndexOf(',');
  if (dot >= 0 && comma >= 0) {
    s = dot > comma ? s.replace(/,/g, '') : s.replace(/\./g, '').replace(',', '.');
  } else if (/^-?[1-9]\d{0,2}([.,]\d{3})+$/.test(s)) {
    s = s.replace(/[.,]/g, '');
  } else {
    s = s.replace(',', '.');
  }
  return s === '' ? NaN : Number(s);
}

export const fmt = (v: number, digits = 2) =>
  v.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
