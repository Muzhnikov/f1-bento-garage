import { Card } from '@/components/ui/Card/Card';
import Skeleton from '@/components/ui/Skeleton/Skeleton';
import styles from './HeroCard.module.css';

export function HeroCardSkeleton() {
  return (
    <Card className={styles.hero}>
      <div className={styles.content}>
        <Skeleton
          width={120}
          height={16}
          radius={999}
          className={styles.eyebrow}
        />
        <Skeleton width='60%' height={48} radius={12} />

        <Skeleton
          width='80%'
          height={20}
          radius={8}
          className={styles.description}
        />

        <div className={styles.button}>
          <Skeleton width={160} height={24} radius={8} />
          <Skeleton width={24} height={24} radius={8} />
        </div>
      </div>
    </Card>
  );
}
