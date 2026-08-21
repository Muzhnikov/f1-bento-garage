import type { Metadata } from 'next';
import RaceGlobe from '@/components/races/RaceGlobe/RaceGlobe';
import { racesMock } from '@/data/races.mock';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: '2026 race globe · F1 bento garage',
  description: 'Explore the 2026 Formula 1 season on an interactive globe.',
};

export default function RaceGlobePage() {
  return (
    <main className={styles.page}>
      <RaceGlobe races={racesMock} />
    </main>
  );
}
