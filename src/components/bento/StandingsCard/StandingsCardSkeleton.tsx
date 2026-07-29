import { Card } from '@/components/ui/Card/Card';
import Skeleton from '@/components/ui/Skeleton/Skeleton';
import styles from './StandingsCard.module.css';

const SKELETON_KEYS = ['first', 'second', 'third', 'fourth', 'fifth'];

export default function StandingsCardSkeleton() {
  return (
    <Card className={styles.card}>
      <Skeleton width={150} height={12} radius={999} />

      <div className={styles.marquee}>
        <div className={styles.skeletonPins}>
          {SKELETON_KEYS.map((key) => (
            <Skeleton
              key={key}
              width={100}
              height={32}
              radius={6}
              className={styles.skeletonPin}
            />
          ))}
        </div>
      </div>
    </Card>
  );
}
