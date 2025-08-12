import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Head from "next/head";
import { RecoilRoot } from "recoil";

export default function App({ Component, pageProps }: AppProps) {

  return (
    <RecoilRoot>
      <Head>
        <title>Jeetcode</title>
        <meta
          name="description"
          content="Jeetcode is a platform for learning and practicing coding problems."
        />
        <link rel="icon" href="/favicon.png" />
      </Head>

      <Component {...pageProps} />;

    </RecoilRoot>
  );
}
