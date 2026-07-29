import { notFound } from 'next/navigation';
import BentoGrid from '@/components/bento/BentoGrid/BentoGrid';
import { getDriverChampionship } from '@/services/drivers.service';
import { getNextRace } from '@/services/races.service';
import { getTeamBySlug, getTeamsNavigation } from '@/services/teams.service';
import type { TeamSlug } from '@/types/team';

export default async function TeamsPage({
  params,
}: {
  params: Promise<{ slug: TeamSlug }>;
}) {
  const { slug } = await params;
  const [team, teamsNavigation, race, championship] = await Promise.all([
    getTeamBySlug(slug),
    getTeamsNavigation(),
    getNextRace(),
    getDriverChampionship(),
  ]);

  if (!team) {
    notFound();
  }

  return (
    <BentoGrid
      team={team}
      teamsNavigation={teamsNavigation}
      race={race}
      championship={championship}
    />
  );
}
