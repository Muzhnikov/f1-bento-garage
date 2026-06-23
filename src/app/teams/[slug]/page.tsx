import { notFound } from 'next/navigation';
import BentoGrid from '@/components/bento/BentoGrid/BentoGrid';
import { getTeamBySlug, getTeamsNavigation } from '@/services/teams.service';
import type { TeamSlug } from '@/types/team';

export default async function TeamsPage({
  params,
}: {
  params: Promise<{ slug: TeamSlug }>;
}) {
  const { slug } = await params;
  const [team, teamsNavigation] = await Promise.all([
    getTeamBySlug(slug),
    getTeamsNavigation(),
  ]);

  if (!team) {
    notFound();
  }

  return <BentoGrid team={team} teamsNavigation={teamsNavigation} />;
}
