'use client';

import { createLayout } from 'animejs';
import { useEffect, useRef } from 'react';
import {
  loadTrackPath,
  startTrackAnimation,
} from '@/components/tracks/TrackAnimation/TrackAnimation';
import type { Race } from '@/types/race';
import RaceCard from '../RaceCard/RaceCard';
import styles from './RacesPage.module.css';

interface RacesPageProps {
  races: Race[];
}

const MODAL_TRANSITION_DURATION = 1000;
const TRACK_ANIMATION_DURATION = 3600;

function createWarmClones(dialog: HTMLDialogElement) {
  const page = dialog.closest('main');
  if (!page) return [];
  const cards = page.querySelectorAll<HTMLElement>('[data-race-card]');
  const clones: HTMLElement[] = [];

  cards.forEach((card) => {
    if (dialog.contains(card)) return;
    const clone = card.cloneNode(true) as HTMLElement;
    clone.querySelector('[data-modal-reveal]')?.remove();
    clone.inert = true;
    clone.setAttribute('aria-hidden', 'true');
    clones.push(clone);
  });

  return clones;
}

function primeDialog(dialog: HTMLDialogElement, warmClones: HTMLElement[]) {
  dialog.replaceChildren(...warmClones);
}

function restoreLayoutIds(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('[data-layout-key]').forEach((element) => {
    const layoutKey = element.dataset.layoutKey;
    if (layoutKey) element.dataset.layoutId = layoutKey;
  });
}

export default function RacesPage({ races }: RacesPageProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const layoutRef = useRef<ReturnType<typeof createLayout> | null>(null);
  const sourceRef = useRef<HTMLElement | null>(null);
  const stopTrackRef = useRef<(() => void) | null>(null);
  const warmClonesRef = useRef<HTMLElement[]>([]);
  const openingRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (warmClonesRef.current.length === 0) {
      warmClonesRef.current = createWarmClones(dialog);
    }
    primeDialog(dialog, warmClonesRef.current);

    const layout = createLayout(dialog, {
      children: [
        '[data-race-card]',
        '[data-race-track]',
        '[data-race-flag]',
        '[data-race-circuit]',
        '[data-race-location]',
        '[data-race-round]',
        '[data-race-date]',
        'h2',
        'h3',
        'p',
      ],
      properties: ['--overlay-alpha'],
    });
    layoutRef.current = layout;

    return () => {
      stopTrackRef.current?.();
      layout.revert();
      const page = dialog.closest('main');
      if (page) restoreLayoutIds(page);
      if (layoutRef.current === layout) layoutRef.current = null;
    };
  }, []);

  const closeModal = () => {
    const dialog = dialogRef.current;
    const layout = layoutRef.current;
    const source = sourceRef.current;
    if (!dialog?.open || !layout || !source) return;

    stopTrackRef.current?.();
    stopTrackRef.current = null;
    dialog.dataset.transitioning = 'true';
    dialog.dataset.closing = 'true';

    layout.update(
      () => {
        dialog.close();
        source.removeAttribute('data-modal-source-open');
        source.querySelector<HTMLButtonElement>('button')?.focus();
      },
      {
        duration: MODAL_TRANSITION_DURATION,
        ease: 'inOutQuart',
        onComplete: () => {
          dialog.removeAttribute('data-transitioning');
          dialog.removeAttribute('data-closing');
          sourceRef.current = null;
          primeDialog(dialog, warmClonesRef.current);
        },
      },
    );
  };

  const openModal = async (source: HTMLElement) => {
    const dialog = dialogRef.current;
    const layout = layoutRef.current;
    if (
      !dialog ||
      !layout ||
      dialog.open ||
      dialog.dataset.transitioning === 'true' ||
      openingRef.current
    ) {
      return;
    }

    let trackPath = '';
    openingRef.current = true;
    try {
      const trackSource = source.querySelector<HTMLElement>(
        '[data-track-source]',
      )?.dataset.trackSource;

      if (trackSource) {
        trackPath = await loadTrackPath(trackSource);
      }
    } catch (error: unknown) {
      console.warn(error);
    } finally {
      openingRef.current = false;
    }

    if (!source.isConnected || dialog.open || layoutRef.current !== layout) {
      return;
    }

    const clone = source.cloneNode(true) as HTMLElement;
    if (trackPath) {
      clone
        .querySelectorAll<SVGPathElement>(
          '[data-track-line], [data-track-shadow]',
        )
        .forEach((path) => {
          path.setAttribute('d', trackPath);
        });
    }
    dialog.replaceChildren(clone);
    dialog.dataset.transitioning = 'true';
    dialog.removeAttribute('data-closing');
    const raceTitle =
      source.querySelector<HTMLElement>('[data-race-title]')?.textContent;
    if (raceTitle)
      dialog.setAttribute('aria-label', `${raceTitle} race details`);
    sourceRef.current = source;

    layout.update(
      () => {
        dialog.showModal();
        source.dataset.modalSourceOpen = 'true';
      },
      {
        duration: MODAL_TRANSITION_DURATION,
        onComplete: () => {
          if (
            !dialog.open ||
            dialog.dataset.closing === 'true' ||
            sourceRef.current !== source
          ) {
            return;
          }
          stopTrackRef.current = startTrackAnimation(clone, {
            duration: TRACK_ANIMATION_DURATION,
          });
          dialog.removeAttribute('data-transitioning');
        },
      },
    );
  };

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>
            2026 season · {races.length} rounds
          </span>
          <h1>Race calendar</h1>
        </div>
        <p>
          Explore every circuit on the Formula 1 calendar. Select a race to
          discover its story, stats and recent winners.
        </p>
      </header>

      <div className={styles.rule}>
        <span>01</span>
        <span className={styles.ruleLine} aria-hidden='true' />
        <span>{races.length}</span>
      </div>

      <section className={styles.grid} aria-label='2026 Formula 1 races'>
        {races.map((race) => (
          <RaceCard key={race.id} race={race} onOpen={openModal} />
        ))}
      </section>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        onCancel={(event) => {
          event.preventDefault();
          closeModal();
        }}
        onClick={(event) => {
          const target = event.target as HTMLElement;
          if (
            target === event.currentTarget ||
            target.closest('[data-close-race-modal]')
          ) {
            closeModal();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') closeModal();
        }}
      />
    </main>
  );
}
