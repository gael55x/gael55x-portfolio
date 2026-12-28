import { Source_Serif_4 } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import Header from '@/components/Header';
import './globals.css';

const serif = Source_Serif_4({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-serif',
  display: 'swap',
});
const title = 'Gaille Amolong, AI Platform & Security Engineer';
const description =
  'I ship production AI and security systems and publish the proof. Senior software engineer at Willed and lead software engineer at BitWork Solutions. I also make open-source developer tools.';

export const viewport = { themeColor: '#f7f9fa' };
export const metadata = {
  metadataBase: new URL('https://gailleamolong.vercel.app'),
  title: { default: title, template: '%s | Gaille Amolong' },
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/',
    locale: 'en_US',
    siteName: 'Gaille Amolong',
  },
  twitter: { card: 'summary_large_image', title, description },
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={serif.variable}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        {children}
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  );
}
