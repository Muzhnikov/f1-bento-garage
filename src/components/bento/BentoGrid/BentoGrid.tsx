import type { CSSProperties } from 'react';
import { CarCard } from '@/components/bento/CarCard/CarCard';
import DriverCard from '@/components/bento/DriverCard/DriverCard';
import GarageCard from '@/components/bento/GarageCard/GarageCard';
import { HeroCard } from '@/components/bento/HeroCard/HeroCard';
import LogoCard from '@/components/bento/LogoCard/LogoCard';
import QuoteCard from '@/components/bento/QuoteCard/QuoteCard';
import RaceCard from '@/components/bento/RaceCard/RaceCard';
import StandingsCard from '@/components/bento/StandingsCard/StandingsCard';
import TeamStatsCard from '@/components/bento/TeamStats/TeamStatsCard';
import TeamsNavigationCard from '@/components/bento/TeamsNavigation/TeamsNavigationCard';
import TelemetryCard from '@/components/bento/TelemetryCard/TelemetryCard';
import type { Race } from '@/types/race';
import type {
  ChampionshipDriver,
  Team,
  TeamNavigationItem,
} from '@/types/team';
import styles from './BentoGrid.module.css';

interface BentoGridProps {
  team: Team;
  teamsNavigation: TeamNavigationItem[];
  race: Race;
  championship: ChampionshipDriver[];
}

export default function BentoGrid({
  team,
  teamsNavigation,
  race,
  championship,
}: BentoGridProps) {
  return (
    <main
      className={styles.bento}
      data-scroll-accent={team.slug}
      style={
        {
          '--team-primary': team.theme.primary,
          '--team-secondary': team.theme.secondary,
          '--team-accent': team.theme.accent,
          '--team-bg': team.theme.background,
          '--team-card': team.theme.card,
          '--team-pattern': `url(/images/patterns/${team.slug}-pattern.svg)`,
        } as CSSProperties
      }
    >
      <div className={styles.hero}>
        <HeroCard team={team} />
      </div>

      <div className={styles.car}>
        <CarCard car={team.car} />
      </div>

      <div className={styles.logo}>
        <LogoCard fullLogo={team.fullLogo} />
      </div>

      <div className={styles.nav}>
        <TeamsNavigationCard currentSlug={team.slug} items={teamsNavigation} />
      </div>

      <div className={styles.driverOne}>
        <DriverCard driver={team.drivers[0]} />
      </div>

      <div className={styles.driverTwo}>
        <DriverCard driver={team.drivers[1]} />
      </div>

      <div className={styles.stats}>
        <TeamStatsCard stats={team.stats} />
      </div>

      <div className={styles.telemetry}>
        <TelemetryCard telemetry={team.telemetry} />
      </div>

      <div className={styles.garage}>
        <GarageCard status={team.garageStatus} />
      </div>

      <div className={styles.quote}>
        <QuoteCard quote={team.quote} name={team.name} />
      </div>

      <div className={styles.raceBar}>
        <RaceCard race={race} />
      </div>

      <div className={styles.standingsBar}>
        <StandingsCard championship={championship} />
      </div>
    </main>
  );
}
