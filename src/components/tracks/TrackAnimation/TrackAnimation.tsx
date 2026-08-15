'use client';

import { animate, svg } from 'animejs';
import { useEffect, useRef, useState } from 'react';

import styles from './TrackAnimation.module.css';

interface TrackAnimationProps {
  source: string;
  title?: string;
  className?: string;
  duration?: number;
  loop?: boolean;
  withCar?: boolean;
  animated?: boolean;
}

interface TrackAnimationOptions {
  duration?: number;
  loop?: boolean;
  withCar?: boolean;
}

const trackPathCache = new Map<string, Promise<string>>();

export function loadTrackPath(source: string) {
  const cachedPath = trackPathCache.get(source);
  if (cachedPath) return cachedPath;

  const pathRequest = fetch(source)
    .then((response) => {
      if (!response.ok) throw new Error(`Unable to load track: ${source}`);
      return response.text();
    })
    .then((markup) => {
      const svgDocument = new DOMParser().parseFromString(
        markup,
        'image/svg+xml',
      );
      const path = svgDocument.querySelector('path')?.getAttribute('d');
      if (!path) throw new Error(`Track does not contain a path: ${source}`);
      return path;
    })
    .catch((error: unknown) => {
      trackPathCache.delete(source);
      throw error;
    });

  trackPathCache.set(source, pathRequest);
  return pathRequest;
}

export function startTrackAnimation(
  root: ParentNode,
  { duration = 5000, loop = false, withCar = true }: TrackAnimationOptions = {},
) {
  const track = root.querySelector<SVGPathElement>('[data-track-line]');
  const car = root.querySelector<HTMLElement>('[data-track-car]');

  if (!track?.getAttribute('d')) return () => undefined;

  const carAnimation =
    withCar && car
      ? animate(car, {
          ease: 'linear',
          duration,
          loop,
          ...svg.createMotionPath(track),
        })
      : null;

  const drawAnimation = animate(svg.createDrawable(track), {
    draw: '0 1',
    ease: 'linear',
    duration,
    loop,
  });

  return () => {
    carAnimation?.revert();
    drawAnimation.revert();
  };
}

export default function TrackAnimation({
  source,
  title = 'Race track',
  className = '',
  duration = 5000,
  loop = false,
  withCar = true,
  animated = true,
}: TrackAnimationProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [renderedPath, setRenderedPath] = useState('');

  useEffect(() => {
    let active = true;
    setRenderedPath('');

    loadTrackPath(source)
      .then((path) => {
        if (active) setRenderedPath(path);
      })
      .catch((error: unknown) => {
        if (active) console.warn(error);
      });

    return () => {
      active = false;
    };
  }, [source]);

  useEffect(() => {
    if (!animated || !wrapperRef.current || !renderedPath) return;
    return startTrackAnimation(wrapperRef.current, { duration, loop, withCar });
  }, [animated, duration, loop, renderedPath, withCar]);

  return (
    <div
      ref={wrapperRef}
      className={`${styles.wrapper} ${className}`}
      data-track-source={source}
    >
      <svg
        className={styles.svg}
        viewBox='0 0 500 500'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <title>{title}</title>

        <path
          className={styles.trackShadow}
          d={renderedPath}
          data-track-shadow
        />

        <path className={styles.track} d={renderedPath} data-track-line />
      </svg>

      {withCar && <div className={styles.car} data-track-car />}
    </div>
  );
}
