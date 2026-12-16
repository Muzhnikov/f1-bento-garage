'use client';

import { useEffect, useRef, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { DriverResult } from '@/types/driver';
import styles from './DriverPerformance.module.css';

const metrics = {
  points: 'Points',
  finish: 'Finishes',
  qualifying: 'Qualifying',
} as const;
export default function DriverPerformance({
  results,
  color,
}: {
  results: DriverResult[];
  color: string;
}) {
  const [metric, setMetric] = useState<keyof typeof metrics>('points');
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (root.current) observer.observe(root.current);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', update);
    };
  }, []);
  const positions = metric !== 'points';
  return (
    <div ref={root}>
      <fieldset className={styles.controls} aria-label='Chart metric'>
        {Object.entries(metrics).map(([key, label]) => (
          <button
            key={key}
            type='button'
            aria-pressed={metric === key}
            onClick={() => setMetric(key as keyof typeof metrics)}
          >
            {label}
          </button>
        ))}
      </fieldset>
      <p className={styles.caption}>
        {positions
          ? 'Position · gaps indicate no ranked result'
          : 'Race weekend points per round'}{' '}
        · 2026 season
      </p>
      <div className={styles.chart}>
        {visible && (
          <LineChart
            data={results}
            margin={{ top: 16, right: 16, bottom: 8, left: -20 }}
            accessibilityLayer
            responsive
            style={{ width: '100%', height: '100%' }}
          >
            <CartesianGrid
              stroke='#263041'
              strokeDasharray='3 5'
              vertical={false}
            />
            <XAxis
              dataKey='round'
              tick={{ fill: '#9ca3af', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              minTickGap={12}
            />
            <YAxis
              reversed={positions}
              domain={positions ? [1, 22] : [0, 'dataMax + 4']}
              allowDecimals={false}
              tick={{ fill: '#9ca3af', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: '#0b1322',
                border: '1px solid #394456',
                borderRadius: 10,
                color: '#fff',
              }}
              formatter={(value) => [
                positions ? `P${value}` : `${value} pts`,
                metrics[metric],
              ]}
            />
            <Line
              key={metric}
              type='linear'
              dataKey={(row: DriverResult) =>
                typeof row[metric] === 'number' ? row[metric] : null
              }
              name={metrics[metric]}
              stroke={color}
              strokeWidth={3}
              dot={{ r: 3, fill: color }}
              activeDot={{ r: 6 }}
              isAnimationActive={!reducedMotion}
              animationDuration={800}
            />
          </LineChart>
        )}
      </div>
      <details className={styles.data}>
        <summary>View race data</summary>
        <div className={styles.tableWrap}>
          <table>
            <caption>2026 season results</caption>
            <thead>
              <tr>
                <th scope='col'>Round</th>
                <th scope='col'>Points</th>
                <th scope='col'>Finish</th>
                <th scope='col'>Qualifying</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result) => (
                <tr key={result.round}>
                  <th scope='row'>{result.round}</th>
                  <td>{result.points}</td>
                  <td>
                    {typeof result.finish === 'number' ? 'P' : ''}
                    {result.finish}
                  </td>
                  <td>
                    {typeof result.qualifying === 'number' ? 'P' : ''}
                    {result.qualifying}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
