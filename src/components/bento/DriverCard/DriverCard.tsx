import { ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Card } from '@/components/ui/Card/Card';
import type { Driver } from '@/types/team';

import styles from './DriverCard.module.css';

interface DriverCardProps {
  driver: Driver;
}

export default function DriverCard({ driver }: DriverCardProps) {
  return (
    <Card className={styles.card}>
      <Image
        src={driver.image}
        alt={`${driver.name} ${driver.surname}`}
        fill
        sizes='(max-width: 768px) calc(100vw - 20px), (max-width: 1292px) 45vw, 25vw'
        className={styles.image}
      />

      <span className={styles.number}>{driver.number}</span>

      <div className={styles.content}>
        <div>
          <p className={styles.name}>{driver.name}</p>
          <h2 className={styles.surname}>{driver.surname}</h2>
          <p className={styles.description}>{driver.description}</p>
        </div>

        <Link href={`/drivers/${driver.id}`} className={styles.link}>
          View profile
          <ChevronRight size={18} className={styles.arrow} />
        </Link>
      </div>
    </Card>
  );
}
