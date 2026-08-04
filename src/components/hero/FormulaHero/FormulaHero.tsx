'use client';

import { MoveRight } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { F1Logo } from '@/components/ui/F1Logo/F1Logo';
import styles from './FormulaHero.module.css';

export default function FormulaHero() {
  const heroRef = useRef<HTMLElement>(null);
  const pointer = useRef({ x: 62, y: 52 });
  const current = useRef({ x: 62, y: 52 });

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let frame = 0;
    let active = false;
    let touchActive = false;

    const isTouchLike = (event: PointerEvent) =>
      event.pointerType === 'touch' || event.pointerType === 'pen';

    const updatePointer = (event: PointerEvent) => {
      const bounds = hero.getBoundingClientRect();
      pointer.current = {
        x: ((event.clientX - bounds.left) / bounds.width) * 100,
        y: ((event.clientY - bounds.top) / bounds.height) * 100,
      };
    };

    const render = () => {
      current.current.x += (pointer.current.x - current.current.x) * 0.085;
      current.current.y += (pointer.current.y - current.current.y) * 0.085;
      hero.style.setProperty('--spot-x', `${current.current.x}%`);
      hero.style.setProperty('--spot-y', `${current.current.y}%`);

      if (
        active ||
        Math.abs(pointer.current.x - current.current.x) > 0.02 ||
        Math.abs(pointer.current.y - current.current.y) > 0.02
      ) {
        frame = requestAnimationFrame(render);
      }
    };

    const activate = () => {
      if (!active) {
        active = true;
        hero.dataset.spotlight = 'active';
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(render);
      }
    };

    const deactivate = () => {
      active = false;
      hero.dataset.spotlight = 'idle';
    };

    const move = (event: PointerEvent) => {
      if (isTouchLike(event) && !touchActive) return;

      updatePointer(event);

      if (!isTouchLike(event)) activate();
    };

    const down = (event: PointerEvent) => {
      if (!isTouchLike(event)) return;

      touchActive = true;
      updatePointer(event);
      current.current = { ...pointer.current };
      hero.style.setProperty('--spot-x', `${current.current.x}%`);
      hero.style.setProperty('--spot-y', `${current.current.y}%`);
      hero.setPointerCapture(event.pointerId);
      activate();
    };

    const endTouch = (event: PointerEvent) => {
      if (!isTouchLike(event)) return;

      touchActive = false;
      deactivate();

      if (hero.hasPointerCapture(event.pointerId)) {
        hero.releasePointerCapture(event.pointerId);
      }
    };

    const leave = (event: PointerEvent) => {
      if (!isTouchLike(event)) deactivate();
    };

    hero.addEventListener('pointerdown', down);
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerup', endTouch);
    hero.addEventListener('pointercancel', endTouch);
    hero.addEventListener('pointerleave', leave);

    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener('pointerdown', down);
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerup', endTouch);
      hero.removeEventListener('pointercancel', endTouch);
      hero.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <main ref={heroRef} className={styles.hero} data-spotlight='idle'>
      <div className={styles.baseImage} aria-hidden='true' />
      <div className={styles.revealImage} aria-hidden='true' />

      <header className={styles.header}>
        <div className={styles.brand}>
          <F1Logo className={styles.logoMark} />
          <Link href='/'>BENTO</Link>
        </div>
      </header>

      <section className={styles.heroContent}>
        <p className={styles.eyebrow}>
          <span /> The pursuit of perfect <span />
        </p>
        <h1 className={styles.title}>
          <span>Beyond the limit</span>
          <strong>Every millisecond matters</strong>
        </h1>
      </section>

      <div className={styles.bottom}>
        <div className={styles.manifesto}>
          <span className={styles.quoteMark} aria-hidden='true'>
            “
          </span>
          <p>
            <span>This is not an ordinary sport.</span>
            <strong>This is Formula 1</strong>
          </p>
        </div>

        <div className={styles.explore}>
          <p>
            Explore the teams, drivers, machines and telemetry that define the
            fastest racing championship in the world.
          </p>
          <Link href='/teams/redbull' className={styles.primaryButton}>
            Explore the grid
            <MoveRight size={20} aria-hidden='true' />
          </Link>
        </div>
      </div>
    </main>
  );
}
