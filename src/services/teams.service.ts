import { parseApiResponse } from '@/services/api/apiResponse';
import type { Team, TeamNavigationItem, TeamSlug } from '@/types/team';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export async function getTeamBySlug(slug: TeamSlug): Promise<Team | null> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/teams/${slug}`,
  );

  const result = await parseApiResponse<Team>(response);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok || !result.success || !result.data) {
    throw new Error(result.error ?? 'Failed to fetch team');
  }

  return result.data;
}

export async function getTeamsNavigation(): Promise<TeamNavigationItem[]> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/teams/navigation`,
  );

  const result = await parseApiResponse<TeamNavigationItem[]>(response);

  if (!response.ok || !result.success || !result.data) {
    throw new Error(result.error ?? 'Failed to fetch teams navigation');
  }

  return result.data;
}
