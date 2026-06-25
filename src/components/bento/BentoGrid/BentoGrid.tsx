import type { CSSProperties } from 'react';
import { CarCard } from '@/components/bento/CarCard/CarCard';
import DriverCard from '@/components/bento/DriverCard/DriverCard';
import { HeroCard } from '@/components/bento/HeroCard/HeroCard';
import LogoCard from '@/components/bento/LogoCard/LogoCard';
import TeamsNavigationCard from '@/components/bento/TeamsNavigation/TeamsNavigationCard';
import type { Team, TeamNavigationItem } from '@/types/team';

interface BentoGridProps {
  team: Team;
  teamsNavigation: TeamNavigationItem[];
}

export default function BentoGrid({ team, teamsNavigation }: BentoGridProps) {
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
      <HeroCard team={team} />
      <CarCard car={team.car} />
      <TeamsNavigationCard currentSlug={team.slug} items={teamsNavigation} />
      <LogoCard fullLogo={team.fullLogo} />
      <DriverCard driver={team.drivers[0]} />
      <DriverCard driver={team.drivers[1]} />
    </main>
  );
}
