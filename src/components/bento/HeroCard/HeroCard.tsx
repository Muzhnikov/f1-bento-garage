import { MoveUpRight } from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Card } from '@/components/ui/Card/Card';
import type { Team } from '@/types/team';

import styles from './HeroCard.module.css';

interface HeroCardProps {
  team: Team;
}

export function HeroCard({ team }: HeroCardProps) {
  return (
    <Card
      className={styles.hero}
      style={
        {
          '--hero-pattern': `url(${team.heroPattern})`,
        } as CSSProperties
      }
    >
      <div className={styles.pattern} />

      <div className={styles.content}>
        <p className={styles.eyebrow}>
          {team.subtitle} <span>{'///'}</span>
        </p>

        <h1>{team.name}</h1>
        <p className={styles.description}>{team.description}</p>

        <Link href={team.teamLink} className={styles.button}>
          Discover the team
          <MoveUpRight className={styles.arrow} />
        </Link>
      </div>
    </Card>
  );
}
