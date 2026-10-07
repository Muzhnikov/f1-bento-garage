import type { Metadata } from 'next';
import RacesPage from '@/components/races/RacesPage/RacesPage';
import { racesMock } from '@/data/races.mock';

export const metadata: Metadata = {
  title: 'Race calendar',
  description:
    'Explore every circuit and round on the Formula 1 race calendar.',
  alternates: {
    canonical: '/races',
  },
  openGraph: {
    title: 'Race calendar | F1 Bento Garage',
    description:
      'Explore every circuit and round on the Formula 1 race calendar.',
    url: '/races',
    images: ['/images/races/australia.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Race calendar | F1 Bento Garage',
    description:
      'Explore every circuit and round on the Formula 1 race calendar.',
    images: ['/images/races/australia.webp'],
  },
};

export default function Page() {
  return <RacesPage races={racesMock} />;
}
