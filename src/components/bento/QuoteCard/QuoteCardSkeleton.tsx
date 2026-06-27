import { Card } from '@/components/ui/Card/Card';
import Skeleton from '@/components/ui/Skeleton/Skeleton';
import styles from './QuoteCard.module.css';

export default function QuoteCardSkeleton() {
  return (
    <Card className={styles.card}>
      <div className={styles.content}>
        <Skeleton
          width={24}
          height={24}
          radius={8}
          className={styles.quoteMark}
          style={{ marginBottom: '24px' }}
        />
        <Skeleton
          height={24}
          style={{ marginBottom: '4px' }}
          className={styles.quote}
        />
        <Skeleton height={24} width='80%' className={styles.quote} />
        <Skeleton width='65%' className={styles.teamName} />
      </div>
    </Card>
  );
}
