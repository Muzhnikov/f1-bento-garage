import { parseApiResponse } from '@/services/api/apiResponse';
import type { ChampionshipDriver } from '@/types/team';

export async function getDriverChampionship(): Promise<ChampionshipDriver[]> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/drivers/championship`,
  );

  const result = await parseApiResponse<ChampionshipDriver[]>(response);

  if (!response.ok || !result.success || !result.data) {
    throw new Error(result.error ?? 'Failed to fetch driver championship');
  }

  return result.data;
}
