"use client";

import { useTranslation } from 'react-i18next';
import '../src/i18n';

export default function ProductPage() {
  const { t } = useTranslation('product'); // lazy-loaded namespace

  return (
    <main className="p-4">
      <h1>{t('title')}</h1>
      <p>{t('product.description')}</p>
    </main>
  );
}
