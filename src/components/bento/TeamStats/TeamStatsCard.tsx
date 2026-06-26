import { Flag, Gauge, Trophy, Wrench } from 'lucide-react';

import { Card } from '@/components/ui/Card/Card';
import type { TeamStat } from '@/types/team';

import styles from './TeamStatsCard.module.css';

interface TeamStatsCardProps {
  stats: TeamStat[];
}

const icons = {
  Wins: Trophy,
  Podiums: Flag,
  'Top Speed': Gauge,
  'Fastest Pit Stop': Wrench,
};

function StatItem({ label, value, unit, variant }: TeamStat) {
  const Icon = icons[label as keyof typeof icons] ?? Trophy;

  return (
    <div className={styles.item} data-variant={variant}>
      <Icon strokeWidth={2.3} width={28} height={28} />

      <div className={styles.content}>
        <p className={styles.value}>{value}</p>
        <p className={styles.label}>{label}</p>
        {unit && <span className={styles.unit}>{unit}</span>}
      </div>
    </div>
  );
}

export default function TeamStatsCard({ stats }: TeamStatsCardProps) {
  return (
    <Card header='Team stats' className={styles.card}>
      <div className={styles.grid}>
        {stats.map((stat) => (
          <StatItem key={stat.label} {...stat} />
        ))}
      </div>
    </Card>
  );
}
