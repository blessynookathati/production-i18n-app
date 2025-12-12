"use client";

import { useRouter } from 'next/router';
import { formatDate, formatNumber, formatCurrency, relativeTime } from '../lib/format';

export default function LocalizedDemo(){
  const { locale } = useRouter();
  const now = Date.now();

  return (
    <div className="mt-4 space-y-2">
      <div>Formatted date: {formatDate(now, locale, { year:'numeric', month:'long', day:'numeric' })}</div>
      <div>Formatted number: {formatNumber(12345.67, locale)}</div>
      <div>Currency: {formatCurrency(12345.67, locale, locale==='ja'?'JPY':'USD')}</div>
      <div>Relative: {relativeTime(Date.now() - 1000*60*60*2, Date.now(), locale)}</div>
    </div>
  );
}
