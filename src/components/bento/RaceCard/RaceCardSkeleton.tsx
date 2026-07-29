import { Card } from '@/components/ui/Card/Card';
import Skeleton from '@/components/ui/Skeleton/Skeleton';
import styles from './RaceCard.module.css';

export default function RaceCardSkeleton() {
  return (
    <Card className={styles.card}>
      <div className={styles.section}>
        <div className={styles.meta}>
          <Skeleton width={86} height={12} radius={999} />
          <Skeleton width={24} height={20} radius={4} />
          <Skeleton width={128} height={14} radius={999} />
        </div>

        <Skeleton width={96} height={42} radius={12} />

        <div className={styles.details}>
          <Skeleton width={156} height={14} radius={999} />
          <div className={styles.divider} />
          <Skeleton width={118} height={12} radius={999} />
        </div>
      </div>
    </Card>
  );
}
