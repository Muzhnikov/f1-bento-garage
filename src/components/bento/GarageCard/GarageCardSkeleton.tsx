import { CardSkeleton } from '@/components/ui/Card/CardSkeleton';
import Skeleton from '@/components/ui/Skeleton/Skeleton';

import styles from './GarageCard.module.css';

const SKELETON_KEYS = ['first', 'second', 'third', 'fourth'];

function GarageStatusItemSkeleton() {
  return (
    <div className={styles.item}>
      <div className={styles.iconWrap}>
        <Skeleton width={24} height={24} circle />
      </div>

      <div className={styles.copy}>
        <Skeleton width={84} height={10} radius={999} />
        <Skeleton width={76} height={18} radius={8} />
        <Skeleton width={58} height={10} radius={999} />
      </div>
    </div>
  );
}

export default function GarageCardSkeleton() {
  return (
    <CardSkeleton className={styles.card}>
      <div className={styles.live}>
        <Skeleton width={6} height={6} circle />
        <Skeleton width={28} height={10} radius={999} />
      </div>

      <div className={styles.grid}>
        {SKELETON_KEYS.map((key) => (
          <GarageStatusItemSkeleton key={key} />
        ))}
      </div>
    </CardSkeleton>
  );
}
