'use client';

import { ArrowUp } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from './ScrollToTop.module.css';

interface ScrollToTopProps {
  mobilePaths?: string[];
  desktopPaths?: string[];
  visibleAfter?: number;
}

function matchesPath(pathname: string, patterns: string[]) {
  return patterns.some((pattern) => {
    if (pattern === '*') return true;
    if (pattern.endsWith('/*')) {
      const basePath = pattern.slice(0, -2);
      return pathname === basePath || pathname.startsWith(`${basePath}/`);
    }
    return pathname === pattern;
  });
}

export default function ScrollToTop({
  mobilePaths = ['*'],
  desktopPaths = [],
  visibleAfter = 400,
}: ScrollToTopProps) {
  const pathname = usePathname();
  const [pageState, setPageState] = useState({
    isVisible: false,
    progress: 0,
  });
  const showOnMobile = matchesPath(pathname, mobilePaths);
  const showOnDesktop = matchesPath(pathname, desktopPaths);

  useEffect(() => {
    if (!showOnMobile && !showOnDesktop) return;

    let animationFrame = 0;
    const updatePageState = () => {
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        const maxScroll = Math.max(
          document.documentElement.scrollHeight - window.innerHeight,
          0,
        );
        const progress =
          maxScroll === 0
            ? 0
            : Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));

        setPageState({
          isVisible: window.scrollY > visibleAfter,
          progress,
        });
      });
    };

    updatePageState();
    window.addEventListener('scroll', updatePageState, { passive: true });
    window.addEventListener('resize', updatePageState);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('scroll', updatePageState);
      window.removeEventListener('resize', updatePageState);
    };
  }, [showOnMobile, showOnDesktop, visibleAfter]);

  if (!showOnMobile && !showOnDesktop) return null;

  const className = showOnDesktop
    ? `${styles.button} ${styles.desktopEnabled}`
    : styles.button;

  return (
    <button
      type='button'
      className={className}
      data-visible={pageState.isVisible}
      onClick={() => {
        const reduceMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      }}
      aria-label='Scroll to top'
      title='Scroll to top'
      tabIndex={pageState.isVisible ? 0 : -1}
    >
      <svg className={styles.progress} viewBox='0 0 48 48' aria-hidden='true'>
        <circle className={styles.progressTrack} cx='24' cy='24' r='22' />
        <circle
          className={styles.progressValue}
          cx='24'
          cy='24'
          r='22'
          pathLength='100'
          strokeDasharray='100'
          strokeDashoffset={100 - pageState.progress}
        />
      </svg>
      <ArrowUp
        className={styles.icon}
        size={22}
        strokeWidth={2.2}
        aria-hidden='true'
      />
    </button>
  );
}
