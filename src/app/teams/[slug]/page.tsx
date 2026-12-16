import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import BentoGrid from '@/components/bento/BentoGrid/BentoGrid';
import { driversChampionshipMock } from '@/data/drivers-championship.mock';
import { racesMock } from '@/data/races.mock';
import { teamsMock } from '@/data/teams.mock';
import type { TeamSlug } from '@/types/team';

const teamsNavigation = teamsMock.map(({ shortName, slug, logo }) => ({
  shortName,
  slug,
  logo,
}));

const loadTeam = cache(async (slug: TeamSlug) => {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return teamsMock.find((team) => team.slug === slug);
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: TeamSlug }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const team = await loadTeam(slug);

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
  const team = await loadTeam(slug);

  if (!team) {
    notFound();
  }

  return (
    <BentoGrid
      team={team}
      teamsNavigation={teamsNavigation}
      race={racesMock[racesMock.length - 1]}
      championship={driversChampionshipMock}
    />
  );
}
