import {
  Clock3,
  Cloud,
  CloudDrizzle,
  CloudLightning,
  CloudRain,
  CloudSun,
  Flag,
  type LucideIcon,
  SunMedium,
} from 'lucide-react';
import type { CSSProperties } from 'react';

import { Card } from '@/components/ui/Card/Card';
import type {
  GarageStatus,
  RaceMode,
  TyreCompound,
  WeatherCondition,
} from '@/types/team';

import styles from './GarageCard.module.css';

interface GarageCardProps {
  status: GarageStatus;
}

const tyreCompoundConfig: Record<
  TyreCompound,
  { accent: string; label: string; shortLabel: string }
> = {
  intermediate: { accent: '#3fd36a', label: 'Intermediate', shortLabel: 'I' },
  wet: { accent: '#3a7cff', label: 'Wet', shortLabel: 'W' },
  soft: { accent: '#ff5f5f', label: 'Soft', shortLabel: 'S' },
  medium: { accent: '#ffd447', label: 'Medium', shortLabel: 'M' },
  hard: { accent: '#d5dce6', label: 'Hard', shortLabel: 'H' },
};

const raceModeLabels: Record<RaceMode, string> = {
  qualify: 'Qualify',
  race: 'Race',
  push: 'Push',
  attack: 'Attack',
};

const weatherConfig: Record<
  WeatherCondition,
  { accent: string; icon: LucideIcon; label: string }
> = {
  clear: { accent: '#ffd447', icon: SunMedium, label: 'Clear' },
  'partly-cloudy': {
    accent: '#f5ca6a',
    icon: CloudSun,
    label: 'Partly cloudy',
  },
  cloudy: { accent: '#c5d1de', icon: Cloud, label: 'Cloudy' },
  drizzle: { accent: '#67b6ff', icon: CloudDrizzle, label: 'Drizzle' },
  rain: { accent: '#4f8cff', icon: CloudRain, label: 'Rain' },
  storm: { accent: '#9c86ff', icon: CloudLightning, label: 'Storm' },
};

function statusTone(accent: string) {
  return { '--garage-accent': accent } as CSSProperties;
}

export default function GarageCard({ status }: GarageCardProps) {
  const tyre = tyreCompoundConfig[status.tyreCompound];
  const weather = weatherConfig[status.weather.condition];
  const WeatherIcon = weather.icon;

  return (
    <Card header='Garage status' className={styles.card}>
      <span className={styles.live}>
        <span className={styles.liveDot} />
        Live
      </span>

      <div className={styles.grid}>
        <section className={styles.item} style={statusTone(tyre.accent)}>
          <div className={styles.iconWrap}>
            <span className={styles.tyreBadge}>{tyre.shortLabel}</span>
          </div>

          <div className={styles.copy}>
            <span className={styles.label}>Tyre compound</span>
            <span className={styles.value}>{tyre.label}</span>
          </div>
        </section>

        <section className={styles.item} style={statusTone('#86a8ff')}>
          <div className={styles.iconWrap}>
            <Flag size={20} strokeWidth={2.2} />
          </div>

          <div className={styles.copy}>
            <span className={styles.label}>Race mode</span>
            <span className={styles.value}>
              {raceModeLabels[status.raceMode]}
            </span>
          </div>
        </section>

        <section className={styles.item} style={statusTone(weather.accent)}>
          <div className={styles.iconWrap}>
            <WeatherIcon size={20} strokeWidth={2.2} />
          </div>

          <div className={styles.copy}>
            <span className={styles.label}>Weather</span>
            <span className={styles.value}>
              {status.weather.temperatureC}
              &deg;C
            </span>
            <span className={styles.subvalue}>{weather.label}</span>
          </div>
        </section>

        <section className={styles.item} style={statusTone('#d8e0ea')}>
          <div className={styles.iconWrap}>
            <Clock3 size={20} strokeWidth={2.2} />
          </div>

          <div className={styles.copy}>
            <span className={styles.label}>Pit stop time</span>
            <span className={styles.value}>{status.pitStopTime}</span>
            <span className={styles.subvalue}>Season best</span>
          </div>
        </section>
      </div>
    </Card>
  );
}
