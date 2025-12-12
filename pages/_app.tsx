import '../styles/globals.css';
import type { AppProps } from 'next/app';
import '../src/i18n';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

function MyApp({ Component, pageProps }: AppProps) {
  const { locale } = useRouter();
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale || 'en';
    html.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  return <Component {...pageProps} />;
}
export default MyApp;
