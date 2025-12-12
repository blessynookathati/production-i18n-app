import Head from 'next/head';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { useTranslation } from 'react-i18next';
import LocalizedDemo from '../components/LocalizedDemo';

export default function Home(){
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
