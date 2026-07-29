import type { CSSProperties } from 'react';
import styles from './DriverPin.module.css';

interface DriverPinProps {
  surname: string;
  color: string;
  points?: number;
}

export default function DriverPin({ surname, color, points }: DriverPinProps) {
  return (
    <div
      className={styles.pin}
      style={{ '--pin-color': color } as CSSProperties}
    >
      <span className={styles.line} />
      <span className={styles.name}>{surname}</span>
      {typeof points === 'number' && (
        <span className={styles.points}>{points} pts</span>
      )}
    </div>
  );
}
