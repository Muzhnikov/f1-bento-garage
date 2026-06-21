import type { CSSProperties } from 'react';
import { CarCard } from '@/components/bento/CarCard/CarCard';
import { HeroCard } from '@/components/bento/HeroCard/HeroCard';
import type { Team } from '@/types/team';

interface BentoGridProps {
  team: Team;
}

export default function BentoGrid({ team }: BentoGridProps) {
  return (
    <main
      // className={styles.bento}
      style={
        {
          '--team-primary': team.theme.primary,
          '--team-secondary': team.theme.secondary,
          '--team-accent': team.theme.accent,
          '--team-bg': team.theme.background,
          '--team-card': team.theme.card,
        } as CSSProperties
      }
    >
      <HeroCard team={team}></HeroCard>
      <CarCard car={team.car} />
    </main>
  );
}
