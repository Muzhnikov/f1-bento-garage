import { Card } from '@/components/ui/Card/Card';

import styles from './QuoteCard.module.css';

interface QuoteCardProps {
  name: string;
  quote: string;
}

export default function QuoteCard({ name, quote }: QuoteCardProps) {
  return (
    <Card className={styles.card}>
      <div className={styles.pattern} />

      <div className={styles.content}>
        <span className={styles.quoteMark}>“</span>
        <p className={styles.quote}>{quote}</p>
        <p className={styles.teamName}>{name}</p>
      </div>
    </Card>
  );
}
