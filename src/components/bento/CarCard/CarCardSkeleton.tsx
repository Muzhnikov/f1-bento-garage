import { Card } from '@/components/ui/Card/Card';
import Skeleton from '@/components/ui/Skeleton/Skeleton';

import styles from './CarCard.module.css';

const SKELETON_KEYS = ['speed', 'power', 'acceleration', 'weight'];

export function CarCardSkeleton() {
  return (
    <Card className={styles.carCard}>
      <div className={styles.imageSide}>
        <div className={styles.carTitle}>
          <Skeleton width={180} height={60} radius={12} />
          <Skeleton width={140} height={16} radius={999} />
        </div>

        <Skeleton
          className={styles.imageSkeleton}
          width="100%"
          height="100%"
          radius={0}
        />
      </div>

      <div className={styles.specsSide}>
        {SKELETON_KEYS.map((key) => (
          <div className={styles.specItem} key={key}>
            <Skeleton width={20} height={20} circle />

            <div className={styles.specText}>
              <Skeleton width={90} height={10} radius={999} />
              <Skeleton width={130} height={20} radius={8} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
