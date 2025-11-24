import type { Metadata } from 'next';
import { Lato, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-lato',
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant-garamond',
});

export const metadata: Metadata = {
  title: 'Proxxy - Your Executive Multiplier | Letting Leaders Lead',
  description: 'Get 8.3 hours back each week! Remote executive support for leaders to manage communication, operations, and initiatives.',
  openGraph: {
    title: 'Proxxy - Your Executive Multiplier',
    description: 'Get 8.3 hours back each week! Remote executive support for leaders to manage communication, operations, and initiatives.',
    images: [
      {
        url: 'https://proxxy.com/wp-content/uploads/2023/12/YouTube-Proxxy-Banner-8.png',
        width: 1200,
        height: 630,
        alt: 'Proxxy - Your Executive Multiplier',
      },
    ],
    url: 'https://proxxy.com',
    type: 'website',
    siteName: 'Proxxy',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@yourproxxy',
    title: 'Proxxy - Your Executive Multiplier',
    description: 'Get 8.3 hours back each week! Remote executive support for leaders.',
    images: ['https://proxxy.com/wp-content/uploads/2023/12/YouTube-Proxxy-Banner-8.png'],
  },
  icons: {
    icon: 'https://proxxy.com/favicon-32x32.png',
    apple: 'https://proxxy.com/apple-icon-180x180.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${lato.variable} ${cormorantGaramond.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}

