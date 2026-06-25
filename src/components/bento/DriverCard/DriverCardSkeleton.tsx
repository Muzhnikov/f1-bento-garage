import { Card } from '@/components/ui/Card/Card';
import Skeleton from '@/components/ui/Skeleton/Skeleton';
import styles from './DriverCard.module.css';

export default function DriverCardSkeleton() {
  return (
    <Card className={styles.card}>
      <div className={styles.number}>
        <Skeleton width={50} height={50} radius={12} />
      </div>

      <div className={styles.content}>
        <div>
          <Skeleton
            width={70}
            height={14}
            radius={999}
            className={styles.name}
            style={{ marginBottom: 8 }}
          />
          <Skeleton
            width={210}
            height={42}
            radius={12}
            className={styles.surname}
            style={{ marginBottom: 12 }}
          />
          <Skeleton
            width={260}
            height={14}
            radius={999}
            className={styles.description}
          />
          <Skeleton
            width={225}
            height={14}
            radius={999}
            className={styles.description}
            style={{ marginTop: 8 }}
          />
        </div>

        <div className={styles.link}>
          <Skeleton width={100} height={12} radius={999} />
          <Skeleton width={18} height={18} circle />
        </div>
      </div>
    </Card>
  );
}
