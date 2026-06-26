import { CardSkeleton } from '@/components/ui/Card/CardSkeleton';
import Skeleton from '@/components/ui/Skeleton/Skeleton';

import styles from './TeamStatsCard.module.css';

const SKELETON_KEYS = ['first', 'second', 'third', 'fourth'];

function StatItemSkeleton() {
  return (
    <Skeleton height={'100%'} className={styles.item}>
      <Skeleton width={28} height={28} radius={12} />

      <div className={styles.content}>
        <Skeleton width={55} height={22} className={styles.value} />
        <Skeleton width={60} className={styles.label} />
        <Skeleton width={30} className={styles.unit} />
      </div>
    </Skeleton>
  );
}

export default function TeamStatsCard() {
  return (
    <CardSkeleton className={styles.card}>
      <div className={styles.grid}>
        {SKELETON_KEYS.map((key) => (
          <StatItemSkeleton key={key} />
        ))}
      </div>
    </CardSkeleton>
  );
}
