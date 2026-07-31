import { MoveUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui/Card/Card';
import type { Team } from '@/types/team';

import styles from './HeroCard.module.css';

interface HeroCardProps {
  team: Team;
}

export function HeroCard({ team }: HeroCardProps) {
  return (
    <Card className={styles.hero}>
      <Image
        src={team.heroPattern}
        alt=''
        fill
        sizes='(max-width: 768px) calc(100vw - 20px), (max-width: 1292px) calc(100vw - 136px), 50vw'
        className={styles.pattern}
        preload
      />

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
