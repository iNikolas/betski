import "@/styles/globals.scss";
import type { AppProps } from "next/app";
import Layout from "@/config/layout";
import Header from "@/app/components/Header";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Layout>
      <Header />
      <Component {...pageProps} />
    </Layout>
  );
}
