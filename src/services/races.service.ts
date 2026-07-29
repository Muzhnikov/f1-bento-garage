import { parseApiResponse } from '@/services/api/apiResponse';
import type { NextRace } from '@/types/team';

export async function getNextRace(): Promise<NextRace> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/races/next`,
  );

  const result = await parseApiResponse<NextRace>(response);

  if (!response.ok || !result.success || !result.data) {
    throw new Error(result.error ?? 'Failed to fetch next race');
  }

  return result.data;
}
