'use client';

import { ArrowUpRight, Timer, Trophy, X } from 'lucide-react';
import Image from 'next/image';
import TrackAnimation from '@/components/tracks/TrackAnimation/TrackAnimation';
import type { Race } from '@/types/race';
import styles from './RaceCard.module.css';

interface RaceCardProps {
  race: Race;
  onOpen: (source: HTMLElement) => void;
}

export default function RaceCard({ race, onOpen }: RaceCardProps) {
  const layoutPrefix = `race-${race.id}`;

  return (
    <article
      className={styles.card}
      data-race-card
      data-layout-key={layoutPrefix}
      data-layout-id={layoutPrefix}
      style={
        {
          '--race-accent': race.accent,
          '--race-hero': `url("${race.assets.hero}")`,
        } as React.CSSProperties
      }
    >
      <button
        type='button'
        className={styles.trigger}
        data-race-trigger
        onClick={(event) =>
          onOpen(event.currentTarget.closest('[data-race-card]') as HTMLElement)
        }
        aria-label={`Open details for ${race.name}`}
      />

      <div className={styles.topline} data-race-topline>
        <span
          className={styles.round}
          data-race-round
          data-layout-key={`${layoutPrefix}-round`}
          data-layout-id={`${layoutPrefix}-round`}
        >
          Round {String(race.round).padStart(2, '0')}
        </span>
        <span
          className={styles.date}
          data-race-date
          data-layout-key={`${layoutPrefix}-date`}
          data-layout-id={`${layoutPrefix}-date`}
        >
          {race.date}
        </span>
      </div>

      <div
        className={styles.track}
        data-race-track
        data-layout-key={`${layoutPrefix}-track`}
        data-layout-id={`${layoutPrefix}-track`}
        aria-hidden='true'
      >
        <TrackAnimation
          source={race.assets.track}
          title={`${race.circuit} outline`}
          animated={false}
        />
      </div>

      <div className={styles.content} data-race-content>
        <div className={styles.titleRow}>
          <Image
            src={race.assets.flag}
            alt={`Flag of ${race.country}`}
            width={24}
            height={24}
            unoptimized
            data-race-flag
            data-layout-key={`${layoutPrefix}-flag`}
            data-layout-id={`${layoutPrefix}-flag`}
          />
          <h2
            className={styles.name}
            data-race-title
            data-layout-key={`${layoutPrefix}-title`}
            data-layout-id={`${layoutPrefix}-title`}
          >
            {race.shortName}
          </h2>
          <ArrowUpRight className={styles.arrow} size={20} data-card-arrow />
        </div>
        <span
          className={styles.circuit}
          data-race-circuit
          data-layout-key={`${layoutPrefix}-circuit`}
          data-layout-id={`${layoutPrefix}-circuit`}
        >
          {race.circuit}
        </span>
        <span
          className={styles.location}
          data-race-location
          data-layout-key={`${layoutPrefix}-location`}
          data-layout-id={`${layoutPrefix}-location`}
        >
          {race.location}, {race.country}
        </span>
      </div>

      <div className={styles.modalDetails} data-modal-reveal>
        <button
          type='button'
          className={styles.close}
          data-close-race-modal
          aria-label='Close race details'
        >
          <X size={20} />
        </button>

        <section className={styles.story}>
          <span className={styles.sectionLabel}>Circuit story</span>
          <h3>History in every corner</h3>
          <p>{race.history}</p>

          <dl className={styles.stats}>
            <div>
              <dt>Length</dt>
              <dd>{race.lengthKm} km</dd>
            </div>
            <div>
              <dt>Laps</dt>
              <dd>{race.laps}</dd>
            </div>
            <div>
              <dt>First GP</dt>
              <dd>{race.firstGrandPrix}</dd>
            </div>
            <div>
              <dt>Lap record</dt>
              <dd>{race.lapRecord}</dd>
            </div>
          </dl>
        </section>

        <section className={styles.winners}>
          <span className={styles.sectionLabel}>
            <Trophy size={14} /> Previous winners
          </span>
          {race.previousWinners.length > 0 ? (
            <ol>
              {race.previousWinners.map((winner) => (
                <li key={`${winner.year}-${winner.driver}`}>
                  <span className={styles.year}>{winner.year}</span>
                  <span className={styles.driver}>{winner.driver}</span>
                  <span className={styles.team}>{winner.team}</span>
                </li>
              ))}
            </ol>
          ) : (
            <div className={styles.debut}>
              <Timer size={22} />
              <p>
                The first winner will be written into the record books in 2026.
              </p>
            </div>
          )}
        </section>
      </div>
    </article>
  );
}
