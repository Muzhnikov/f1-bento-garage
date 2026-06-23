import { NextResponse } from 'next/server';
import { teamsMock } from '@/data/teams.mock';

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 700)); // имитация задержки ответа api

  const teams = teamsMock.map((team) => ({
    shortName: team.shortName,
    slug: team.slug,
    logo: team.logo,
  }));

  if (!teams) {
    return NextResponse.json(
      {
        success: false,
        error: 'Teams not found',
      },
      { status: 404 },
    );
  }

  return NextResponse.json({ success: true, data: teams });
}
