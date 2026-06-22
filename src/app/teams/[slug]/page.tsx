import { notFound } from 'next/navigation';
import BentoGrid from '@/components/bento/BentoGrid/BentoGrid';
import { getTeamBySlug } from '@/services/teams.service';
import type { TeamSlug } from '@/types/team';

export default async function TeamsPage({
  params,
}: {
  params: Promise<{ slug: TeamSlug }>;
}) {
  const { slug } = await params;
  const team = await getTeamBySlug(slug);

  if (!team) {
    notFound();
  }

  return <BentoGrid team={team} />;
}
