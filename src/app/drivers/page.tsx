import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { driversMock } from '@/data/drivers.mock';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Drivers',
  description:
    'Meet the drivers. Explore their careers, achievements and race results.',
  alternates: {
    canonical: '/drivers',
  },
  openGraph: {
    title: 'Drivers | F1 Bento Garage',
    description:
      'Meet the drivers. Explore their careers, achievements and race results.',
    url: '/drivers',
    images: ['/images/hero/car-track.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Drivers | F1 Bento Garage',
    description:
      'Meet the drivers. Explore their careers, achievements and race results.',
    images: ['/images/hero/car-track.webp'],
  },
};

export default function DriversPage() {
  return (
    <main className={styles.page}>
      <header>
        <span className={styles.eyebrow}>The people behind the pace</span>
        <h1>Meet the grid</h1>
        <p>Explore the stories behind the visor.</p>
      </header>
      <section className={styles.grid} aria-label='Driver profiles'>
        {driversMock.map((driver) => (
          <Link
            key={driver.id}
            href={`/drivers/${driver.id}`}
            className={styles.card}
            style={{ '--driver-accent': driver.team.color } as CSSProperties}
          >
            <span className={styles.number} aria-hidden='true'>
              {driver.number}
            </span>
            <Image
              src={driver.image}
              alt={`${driver.name} ${driver.surname}`}
              fill
              sizes='(max-width: 680px) 95vw, (max-width: 1100px) 45vw, 30vw'
            />
            <div>
              <span className={styles.cardEyebrow}>{driver.team.name}</span>
              <h2>
                <span>{driver.name}</span>
                {driver.surname}
              </h2>
              <p>
                {driver.country}
                <ArrowUpRight size={15} aria-hidden='true' />
              </p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
