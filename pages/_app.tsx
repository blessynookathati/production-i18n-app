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

    useEffect(() => {
    // Auto detect language on first visit
    const saved = localStorage.getItem('i18nextLng');

    if (!saved) {
      const browserLang = navigator.language.split('-')[0];
      const supported = ['en', 'es', 'ar', 'ja'];
      const finalLang = supported.includes(browserLang) ? browserLang : 'en';
      localStorage.setItem('i18nextLng', finalLang);
    }
  }, []);

  return <Component {...pageProps} />;
}
export default MyApp;
