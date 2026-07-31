import { Activity, Gauge, Scale, Settings, Wind, Zap } from 'lucide-react';
import Image from 'next/image';
import { Card } from '@/components/ui/Card/Card';
import type { TeamCar } from '@/types/team';

import styles from './CarCard.module.css';

interface CarCardProps {
  car: TeamCar;
}

const specIcons = {
  'Top Speed': Gauge,
  'Power Unit': Zap,
  Weight: Scale,
  'Aero Balance': Wind,
  Chassis: Settings,
};

function getSpecIcon(label: string) {
  return specIcons[label as keyof typeof specIcons] ?? Activity;
}

export function CarCard({ car }: CarCardProps) {
  return (
    <Card className={styles.carCard}>
      <div className={styles.imageSide}>
        <div className={styles.carTitle}>
          <h2>{car.name}</h2>
          <p>{car.year}</p>
        </div>

        <Image
          src={car.image}
          alt={car.name}
          fill
          sizes='(max-width: 768px) calc(100vw - 20px), (max-width: 1292px) 70vw, 40vw'
          className={styles.carImage}
        />
      </div>

      <div className={styles.specsSide}>
        {car.specs.map((spec) => {
          const Icon = getSpecIcon(spec.label);

          return (
            <div className={styles.specItem} key={spec.label}>
              <Icon size={20} strokeWidth={2.5} />
              <div className={styles.specText}>
                <span>{spec.label}</span>
                <strong>{spec.value}</strong>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
