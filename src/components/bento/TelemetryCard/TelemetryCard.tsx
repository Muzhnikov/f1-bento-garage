import type { CSSProperties } from 'react';
import { Card } from '@/components/ui/Card/Card';
import type { TelemetryItem } from '@/types/team';

import styles from './TelemetryCard.module.css';

interface TelemetryCardProps {
  telemetry: TelemetryItem[];
}

function TelemetryPart({ label, value }: TelemetryItem) {
  return (
    <div
      className={styles.item}
      style={{ '--value': `${value}%` } as CSSProperties}
      data-label={label}
    >
      <span className={styles.label}>{label}</span>
      <div className={styles.track}>
        <span className={styles.fill} />
      </div>
      <span className={styles.value}>{value}%</span>
    </div>
  );
}

export default function TelemetryCard({ telemetry }: TelemetryCardProps) {
  return (
    <Card header='Telemetry' className={styles.card}>
      <div className={styles.grid}>
        {telemetry.map((item) => (
          <TelemetryPart key={item.label} {...item} />
        ))}
      </div>
    </Card>
  );
}
