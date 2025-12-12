export function formatDate(date: Date | number | string, locale: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(locale, options).format(new Date(date));
}

export function formatNumber(value: number, locale: string, options: Intl.NumberFormatOptions = {}) {
  return new Intl.NumberFormat(locale, options).format(value);
}

export function formatCurrency(value: number, locale: string, currency: string = 'USD') {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);
}

export function relativeTime(
  fromDate: Date | number | string,
  toDate: Date = new Date(),
  locale: string = 'en'
) {
  const diff = Math.round((toDate.getTime() - new Date(fromDate).getTime()) / 1000);
  const abs = Math.abs(diff);

  const units = [
    { u: 'year', s: 31536000 },
    { u: 'month', s: 2592000 },
    { u: 'day', s: 86400 },
    { u: 'hour', s: 3600 },
    { u: 'minute', s: 60 },
    { u: 'second', s: 1 }
  ] as const;

  for (const x of units) {
    if (abs >= x.s) {
      const v = Math.round(diff / x.s);
      return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(v, x.u);
    }
  }
  return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(0, 'second');
}
