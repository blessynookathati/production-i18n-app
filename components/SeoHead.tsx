"use client";
import Head from 'next/head';
import { useRouter } from 'next/router';

const locales = ['en', 'es', 'ar', 'ja'];
const base = "http://localhost:3000"; 
// For deployment, this auto-changes (we’ll set environment variable)

export default function SeoHead() {
  const { asPath } = useRouter();

  return (
    <Head>
      {locales.map((lng) => (
        <link
          key={lng}
          rel="alternate"
          hrefLang={lng}
          href={`${base}/${lng}${asPath}`}
        />
      ))}
      <link rel="alternate" hrefLang="x-default" href={`${base}/en${asPath}`} />
    </Head>
  );
}
