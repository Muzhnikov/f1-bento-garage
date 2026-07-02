'use client';

import { animate, svg } from 'animejs';
import { useEffect, useRef } from 'react';

import styles from './TrackAnimation.module.css';

interface TrackAnimationProps {
  path: string;
  title?: string;
  viewBox?: string;
  className?: string;
  duration?: number;
  loop?: boolean;
}

export default function TrackAnimation({
  path,
  title = 'Race track',
  viewBox = '0 0 500 500',
  className = '',
  duration = 5000,
  loop = false,
}: TrackAnimationProps) {
  const trackRef = useRef<SVGPathElement | null>(null);
  const carRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!trackRef.current || !carRef.current) {
      return;
    }

    const carAnimation = animate(carRef.current, {
      ease: 'linear',
      duration,
      loop: loop,
      ...svg.createMotionPath(trackRef.current),
    });

    const drawAnimation = animate(svg.createDrawable(trackRef.current), {
      draw: '0 1',
      ease: 'linear',
      duration,
      loop: loop,
    });

    return () => {
      carAnimation.pause();
      drawAnimation.pause();
    };
  }, [duration, loop]);

  return (
    <div className={`${styles.wrapper} ${className}`}>
      <svg
        className={styles.svg}
        viewBox={viewBox}
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <title>{title}</title>

        <path className={styles.trackShadow} d={path} />

        <path ref={trackRef} className={styles.track} d={path} />
      </svg>

      <div ref={carRef} className={styles.car} />
    </div>
  );
}
