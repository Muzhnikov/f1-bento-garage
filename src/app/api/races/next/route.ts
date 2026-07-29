import { NextResponse } from 'next/server';
import { nextRaceMock } from '@/data/next-race.mock';

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 700));

  const race = nextRaceMock;

  if (!race) {
    return NextResponse.json(
      {
        success: false,
        error: 'Next race not found',
      },
      { status: 404 },
    );
  }

  return NextResponse.json({ success: true, data: race });
}
