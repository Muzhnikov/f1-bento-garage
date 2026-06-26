import type { CSSProperties, ReactNode } from 'react';
import styles from './Card.module.css';

interface CardProps {
  children: ReactNode;
  header?: string;
  className?: string;
  style?: CSSProperties;
}

export function Card({ children, header, className = '', style }: CardProps) {
  return (
    <article className={`${styles.card} ${className}`} style={style}>
      {header && (
        <header className={styles.header}>
          <p className={styles.eyebrow}>{header}</p>
          <span className={styles.accent} />
        </header>
      )}
      {children}
    </article>
  );
}
