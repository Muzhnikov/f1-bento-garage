import { NextResponse } from 'next/server';
import { driversChampionshipMock } from '@/data/drivers-championship.mock';

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 700));

  return NextResponse.json({
    success: true,
    data: driversChampionshipMock,
  });
}
