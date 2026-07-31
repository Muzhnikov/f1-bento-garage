import Image from 'next/image';
import { Card } from '@/components/ui/Card/Card';
import styles from './LogoCard.module.css';

interface LogoCardProps {
  fullLogo: string;
}

export default function LogoCard({ fullLogo }: LogoCardProps) {
  return (
    <Card className={styles.logoCard}>
      <Image
        src={fullLogo}
        alt='team-logo'
        fill
        sizes='(max-width: 768px) calc(100vw - 20px), (max-width: 1292px) 45vw, 25vw'
        className={styles.logo}
      />
    </Card>
  );
}
