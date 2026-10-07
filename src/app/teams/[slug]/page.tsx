import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BentoGrid from '@/components/bento/BentoGrid/BentoGrid';
import { getDriverChampionship } from '@/services/drivers.service';
import { getNextRace } from '@/services/races.service';
import { getTeamBySlug, getTeamsNavigation } from '@/services/teams.service';
import type { TeamSlug } from '@/types/team';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: TeamSlug }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const team = await getTeamBySlug(slug);

  if (!team) {
    return {
      title: 'Team not found',
      description: 'The requested Formula 1 team was not found.',
    };
  }

  return {
    title: team.name,
    description: team.description,
    alternates: {
      canonical: `/teams/${team.slug}`,
    },
    openGraph: {
      title: `${team.name} | F1 Bento Garage`,
      description: team.description,
      url: `/teams/${team.slug}`,
      images: [team.car.image],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${team.name} | F1 Bento Garage`,
      description: team.description,
      images: [team.car.image],
    },
  };
}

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
