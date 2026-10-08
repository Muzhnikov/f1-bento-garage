import Image from 'next/image';
import Link from 'next/link';

import { Card } from '@/components/ui/Card/Card';
import type { TeamNavigationItem, TeamSlug } from '@/types/team';

import styles from './TeamsNavigationCard.module.css';

interface TeamsNavigationCardProps {
  currentSlug: TeamSlug;
  items: TeamNavigationItem[];
}

export default function TeamsNavigationCard({
  currentSlug,
  items,
}: TeamsNavigationCardProps) {
  return (
    <Card className={styles.card} header={'Team select'}>
      <nav className={styles.list}>
        {items.map((item) => {
          const isActive = item.slug === currentSlug;

          return (
            <Link
              key={item.slug}
              href={`/teams/${item.slug}`}
              prefetch={false}
              className={isActive ? styles.itemActive : styles.item}
            >
              <span className={styles.label}>{item.shortName}</span>
              <Image
                src={item.logo}
                alt='team-logo'
                width={32}
                height={32}
                className={styles.logo}
              />
            </Link>
          );
        })}
      </nav>
    </Card>
  );
}
