import type { Metadata } from 'next';
import { Exo_2, Inter } from 'next/font/google';
import AppShell from '@/components/layout/AppShell/AppShell';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const exo2 = Exo_2({
  variable: '--font-exo',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000',
  ),
  title: {
    default: 'F1 Bento Garage',
    template: '%s | F1 Bento Garage',
  },
  description:
    'Explore Formula 1 teams, drivers, circuits and performance through an interactive racing experience.',
  applicationName: 'F1 Bento Garage',
  openGraph: {
    title: 'F1 Bento Garage',
    description:
      'Explore Formula 1 teams, drivers, circuits and performance through an interactive racing experience.',
    siteName: 'F1 Bento Garage',
    url: '/',
    type: 'website',
    locale: 'en_US',
    images: ['/images/hero/car-track.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'F1 Bento Garage',
    description:
      'Explore Formula 1 teams, drivers, circuits and performance through an interactive racing experience.',
    images: ['/images/hero/car-track.webp'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={`${inter.variable} ${exo2.variable}`}>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
