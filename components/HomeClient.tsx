"use client";
"use client";

import Head from 'next/head';
import dynamic from 'next/dynamic';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import LocalizedDemo from './LocalizedDemo';
import SeoHead from './SeoHead';

// ensure i18n is initialized on client
import '../src/i18n';

export default function HomeClient() {
  const { t } = useTranslation('common');

  return (
    <>
      <Head><title>{t('title')}</title></Head>
      <main className="p-4">
        <LanguageSwitcher />
        <h1>{t('greeting.welcome')}</h1>
        <LocalizedDemo />
      </main>
    </>
  );
}
