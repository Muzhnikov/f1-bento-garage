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
  title: 'F1 bento garage',
  description: 'Formula 1 teams bento garage',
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
