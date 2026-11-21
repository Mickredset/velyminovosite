import '../app/globals.css'; // проверьте точный путь к вашему globals.css
import type { AppProps } from 'next/app';

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
