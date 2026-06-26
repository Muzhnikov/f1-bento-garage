import { CardSkeleton } from '@/components/ui/Card/CardSkeleton';
import Skeleton from '@/components/ui/Skeleton/Skeleton';

import styles from './TelemetryCard.module.css';

const SKELETON_KEYS = ['first', 'second', 'third', 'fourth'];

function TelemetryPart() {
  return (
    <div className={styles.item}>
      <Skeleton className={styles.label} />
      <div className={styles.track}>
        <Skeleton width='85%' height={7} radius={999} />
      </div>
      <Skeleton className={styles.value} />
    </div>
  );
}

export default function TelemetryCardSkeleton() {
  return (
    <CardSkeleton className={styles.card}>
      <div className={styles.grid}>
        {SKELETON_KEYS.map((item) => (
          <TelemetryPart key={item} />
        ))}
      </div>
    </CardSkeleton>
  );
}
