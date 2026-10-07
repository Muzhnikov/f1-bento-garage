import type { Metadata } from 'next';
import FormulaHero from '@/components/hero/FormulaHero/FormulaHero';

export const metadata: Metadata = {
  title: {
    absolute: 'Beyond the limit | F1 Bento Garage',
  },
  description:
    'Enter F1 Bento Garage and explore the teams, drivers and machines behind Formula 1.',
  openGraph: {
    title: 'Beyond the limit | F1 Bento Garage',
    description: 'Explore the teams, drivers and machines behind Formula 1.',
    url: '/',
    images: ['/images/hero/car-track.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Beyond the limit | F1 Bento Garage',
    description: 'Explore the teams, drivers and machines behind Formula 1.',
    images: ['/images/hero/car-track.webp'],
  },
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return <FormulaHero />;
}
