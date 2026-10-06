'use client';

import {
  CartesianGrid,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { DriverResult } from '@/types/driver';

export default function SeasonSnapshot({
  results,
  color,
}: {
  results: DriverResult[];
  color: string;
}) {
  let total = 0;
  const data = results.map((result) => {
    total += result.points;
    return { round: result.round, points: total };
  });
  return (
    <LineChart
      data={data}
      margin={{ top: 8, right: 8, left: -24, bottom: 0 }}
      accessibilityLayer
      responsive
      style={{ width: '100%', height: '100%' }}
    >
      <CartesianGrid vertical={false} stroke='#263041' strokeDasharray='3 5' />
      <XAxis
        dataKey='round'
        tick={{ fill: '#9ca3af', fontSize: 9 }}
        axisLine={false}
        tickLine={false}
        minTickGap={24}
      />
      <YAxis
        domain={[0, 'auto']}
        allowDecimals={false}
        tick={{ fill: '#9ca3af', fontSize: 9 }}
        axisLine={false}
        tickLine={false}
        tickCount={3}
      />
      <Tooltip
        contentStyle={{
          background: '#0b1322',
          border: '1px solid #394456',
          borderRadius: 10,
        }}
        formatter={(value) => [`${value} pts`, 'Total points']}
      />
      <Line
        type='linear'
        dataKey='points'
        stroke={color}
        strokeWidth={2.5}
        dot={false}
        activeDot={{ r: 4 }}
        isAnimationActive={false}
      />
    </LineChart>
  );
}
