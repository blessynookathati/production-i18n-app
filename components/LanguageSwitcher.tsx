"use client";

import { useRouter } from 'next/router';
import { useTranslation } from 'react-i18next';

const languages = [
  {code:'en',label:'English'},
  {code:'es',label:'Español'},
  {code:'ar',label:'العربية'},
  {code:'ja',label:'日本語'}
];

export default function LanguageSwitcher(){
  const router = useRouter();
  const { i18n } = useTranslation();

  const change = async (lng: string) => {
    localStorage.setItem('i18nextLng', lng);
    const path = router.asPath;
    await router.push(path, path, { locale: lng });
    i18n.changeLanguage(lng);
  };

  return (
    <select aria-label="Select language" value={router.locale || 'en'} onChange={(e)=>change(e.target.value)}>
      {languages.map(l=> <option key={l.code} value={l.code}>{l.label}</option>)}
    </select>
  );
}
