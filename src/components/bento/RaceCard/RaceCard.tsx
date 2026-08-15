'use client';

import Image from 'next/image';
import TrackAnimation from '@/components/tracks/TrackAnimation/TrackAnimation';
import { Card } from '@/components/ui/Card/Card';
import useElementOnScreen from '@/hooks/useElementOnScreen';
import type { NextRace } from '@/types/team';
import styles from './RaceCard.module.css';

interface RaceCardProps {
  race: NextRace;
}

export default function RaceCard({ race }: RaceCardProps) {
  const [containerRef, isVisible] = useElementOnScreen();

  return (
    <Card className={styles.card}>
      <div ref={containerRef} className={styles.section}>
        <div className={styles.meta}>
          <span className={styles.label}>Next race</span>
          <Image src={race.countryFlag} alt='flag' width={20} height={20} />

          <span className={styles.raceName}>
            <span className={styles.country}>{race.title}</span> Grand Prix
          </span>
        </div>

        <div className={styles.track}>
          {isVisible && (
            <TrackAnimation
              withCar={false}
              source={race.trackImage}
              title={race.title}
              duration={10000}
              className={styles.trackAnimation}
            />
          )}
        </div>

        <div className={styles.details}>
          <span className={styles.circuit}>{race.circuit}</span>

          <div className={styles.divider} />

          <span className={styles.date}>{race.date}</span>
        </div>
      </div>
    </Card>
  );
}
