import type { CSSProperties, ReactNode } from 'react';
import Skeleton from '@/components/ui/Skeleton/Skeleton';
import { Card } from './Card';

import styles from './Card.module.css';

interface CardSkeletonProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  headerWidth?: CSSProperties['width'];
}

export function CardSkeleton({
  children,
  className,
  style,
}: CardSkeletonProps) {
  return (
    <Card className={className} style={style}>
      <header className={styles.header}>
        <Skeleton width={100} height={12} radius={999} />
        <Skeleton width={14} height={2} radius={999} />
      </header>
      {children}
    </Card>
  );
}
