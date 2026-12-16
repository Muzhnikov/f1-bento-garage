'use client';

import Marquee from 'react-fast-marquee';
import { Card } from '@/components/ui/Card/Card';
import DriverPin from '@/components/ui/DriverPin/DriverPin';
import type { ChampionshipDriver } from '@/types/team';
import styles from './StandingsCard.module.css';

interface StandingsCardProps {
  championship: ChampionshipDriver[];
}

export default function StandingsCard({ championship }: StandingsCardProps) {
  return (
    <Card className={styles.card}>
      <span className={styles.title}>2026 final standings</span>
      <div className={styles.marquee}>
        <Marquee
          autoFill
          gradient
          gradientColor='var(--color-bg)'
          gradientWidth={44}
          speed={25}
          pauseOnHover
        >
          {championship.map((driver) => (
            <DriverPin
              key={driver.surname}
              surname={driver.surname}
              color={driver.color}
              points={driver.points}
            />
          ))}
        </Marquee>
      </div>
    </Card>
  );
}
