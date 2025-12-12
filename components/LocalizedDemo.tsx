"use client";

import { useRouter } from 'next/router';
import { formatDate, formatNumber, formatCurrency, relativeTime } from '../lib/format';

export default function LocalizedDemo() {
  const { locale } = useRouter();
  const loc = locale ?? 'en';   // fallback to 'en' when locale is undefined
  const now = new Date();

  return (
    <div className="mt-4 space-y-2">
      <div>
        Formatted date: {formatDate(now, loc, { year: 'numeric', month: 'long', day: 'numeric' })}
      </div>
      <div>Formatted number: {formatNumber(12345.67, loc)}</div>
      <div>Currency: {formatCurrency(12345.67, loc, loc === 'ja' ? 'JPY' : 'USD')}</div>
      <div>Relative: {relativeTime(new Date(Date.now() - 1000 * 60 * 60 * 2), new Date(), loc)}</div>
    </div>
  );
}
