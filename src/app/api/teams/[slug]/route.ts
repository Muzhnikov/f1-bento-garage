import { NextResponse } from 'next/server';
import { teamsMock } from '@/data/teams.mock';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  await new Promise((resolve) => setTimeout(resolve, 700)); // имитация задержки ответа api

  const team = teamsMock.find((team) => team.slug === slug);
  if (!team) {
    return NextResponse.json(
      {
        success: false,
        error: 'No such team',
      },
      { status: 404 },
    );
  }

  return NextResponse.json({ success: true, data: team });
}
