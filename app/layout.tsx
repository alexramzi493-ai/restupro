import type { Metadata, Viewport } from 'next';
import { Anton, Archivo, Inter } from 'next/font/google';
import './globals.css';

const archivoExpanded = Archivo({
  subsets: ['latin'],
  weight: 'variable',
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-archivo',
});

const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-anton',
});

const inter = Inter({
  subsets: ['latin'],
  weight: 'variable',
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'The Wok — Chinese Kitchen & Cocktail Bar',
  description:
    'Interactive editorial website for The Wok — Chinese Kitchen by the Sea.',
  openGraph: {
    title: 'The Wok — Chinese Kitchen & Cocktail Bar',
    description:
      'Interactive editorial website for The Wok — Chinese Kitchen by the Sea.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Wok — Chinese Kitchen & Cocktail Bar',
    description:
      'Interactive editorial website for The Wok — Chinese Kitchen by the Sea.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#B5133C',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivoExpanded.variable} ${anton.variable} ${inter.variable}`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
