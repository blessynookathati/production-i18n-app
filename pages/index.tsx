import dynamic from 'next/dynamic';
import Head from 'next/head';

// Load the client-only home component without SSR
const HomeClient = dynamic(() => import('../components/HomeClient'), { ssr: false });

export default function Home() {
  return (
    <>
      <Head>
        <title>Loading...</title>
      </Head>
      <HomeClient />
    </>
  );
}
