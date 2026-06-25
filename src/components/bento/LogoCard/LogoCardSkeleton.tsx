import { Card } from '@/components/ui/Card/Card';
import Skeleton from '@/components/ui/Skeleton/Skeleton';
import styles from './LogoCard.module.css';

export default function LogoCardSkeleton() {
  return (
    <Card className={styles.logoCard}>
      <Skeleton
        className={styles.logo}
        width='100%'
        height='100%'
        style={{ position: 'absolute', inset: 0 }}
      />
    </Card>
  );
}
