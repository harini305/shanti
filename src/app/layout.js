import localFont from 'next/font/local';
import './globals.css';

const display = localFont({
  src: './fonts/gilda-display-latin-400-normal.woff2',
  weight: '400',
  variable: '--font-display',
  display: 'swap',
});

const body = localFont({
  src: [
    { path: './fonts/dm-sans-latin-400-normal.woff2', weight: '400' },
    { path: './fonts/dm-sans-latin-500-normal.woff2', weight: '500' },
  ],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  title: 'Shanti Boutique Retreat | Adult-only wellness retreat in Tabanan, Bali',
  description:
    '3, 5 and 7 day immersions that begin on the day that feels right for you: yoga, healing flow, cacao ceremonies and Balinese massage beside the rice fields near Yeh Gangga Beach, Bali.',
  icons: { icon: '/img/shanti-logo.png' },
};

export const viewport = { themeColor: '#4F5E51' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
