import { Card } from '@/components/ui/Card/Card';
import Skeleton from '@/components/ui/Skeleton/Skeleton';

import styles from './TeamsNavigationCard.module.css';

const SKELETON_KEYS = ['active', 'second', 'third'];

export default function TeamsNavigationSkeleton() {
  return (
    <Card className={styles.card}>
      <header className={styles.header}>
        <Skeleton width={100} height={12} radius={999} />
        <Skeleton width={14} height={2} radius={999} />
      </header>

      <div className={styles.list}>
        {SKELETON_KEYS.map((key, index) => (
          <div
            key={key}
            className={index === 0 ? styles.itemActive : styles.item}
          >
            <Skeleton width={90} height={16} radius={8} />
            <Skeleton width={24} height={24} circle />
          </div>
        ))}
      </div>
    </Card>
  );
}
