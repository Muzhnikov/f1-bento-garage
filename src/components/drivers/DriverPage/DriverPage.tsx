'use client';

import { animate } from 'animejs';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Flag,
  Medal,
  Timer,
  Trophy,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { type CSSProperties, useLayoutEffect, useRef, useState } from 'react';
import type { DriverProfile } from '@/types/driver';
import DriverPerformance from '../DriverPerformance/DriverPerformance';
import SeasonSnapshot from '../SeasonSnapshot/SeasonSnapshot';
import styles from './DriverPage.module.css';

interface DriverPageProps {
  driver: DriverProfile;
  previous: Pick<DriverProfile, 'id' | 'surname'>;
  next: Pick<DriverProfile, 'id' | 'surname'>;
}

const sections = [
  { id: 'profile', number: '01', label: 'Profile' },
  { id: 'career', number: '02', label: 'Career' },
  { id: 'legacy', number: '03', label: 'Legacy' },
] as const;

export default function DriverPage({
  driver,
  previous,
  next,
}: DriverPageProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState('profile');

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compactLayout = window.matchMedia('(max-width: 900px)');
    const sectionElements = Array.from(
      scroller.querySelectorAll<HTMLElement>('[data-driver-section]'),
    );
    const contentElements = sectionElements
      .map((section) =>
        section.querySelector<HTMLElement>('[data-section-content]'),
      )
      .filter((content): content is HTMLElement => content !== null);
    const runningAnimations = new Set<ReturnType<typeof animate>>();
    const revealedSections = new Set<string>();
    scroller.scrollTop = 0;
    setActiveSection('profile');

    if (!reducedMotion.matches) {
      for (const content of contentElements) {
        content.style.opacity = '0';
        content.style.transform = 'translateY(28px)';
      }
    }

    const revealSection = (section: HTMLElement) => {
      if (revealedSections.has(section.id)) return;
      revealedSections.add(section.id);

      const content = section.querySelector<HTMLElement>(
        '[data-section-content]',
      );
      if (!content || reducedMotion.matches) return;

      const animation = animate(content, {
        opacity: 1,
        y: 0,
        duration: 720,
        ease: 'outQuart',
        onComplete: (self) => runningAnimations.delete(self),
      });
      runningAnimations.add(animation);
    };

    if (typeof IntersectionObserver === 'undefined') {
      for (const section of sectionElements) revealSection(section);
      return () => {
        for (const animation of runningAnimations) animation.cancel();
      };
    }

    const handleIntersection: IntersectionObserverCallback = (entries) => {
      for (const entry of entries) {
        const section = entry.target as HTMLElement;
        if (!entry.isIntersecting) continue;
        if (entry.intersectionRatio >= 0.01) revealSection(section);
        if (entry.intersectionRatio >= 0.55) setActiveSection(section.id);
      }
    };
    let observer: IntersectionObserver;
    const observeSections = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(handleIntersection, {
        root: compactLayout.matches ? null : scroller,
        threshold: [0.01, 0.55],
      });
      for (const section of sectionElements) observer.observe(section);
    };

    observeSections();
    compactLayout.addEventListener('change', observeSections);
    const firstSection = sectionElements[0];
    if (firstSection) revealSection(firstSection);

    return () => {
      observer.disconnect();
      compactLayout.removeEventListener('change', observeSections);
      for (const animation of runningAnimations) animation.cancel();
      runningAnimations.clear();
    };
  }, []);

  const totalPoints = driver.results.reduce(
    (sum, result) => sum + result.points,
    0,
  );
  const stats = [
    { label: 'World titles', value: driver.achievements.titles, icon: Trophy },
    { label: 'Race wins', value: driver.achievements.wins, icon: Flag },
    { label: 'Podiums', value: driver.achievements.podiums, icon: Medal },
    { label: 'Pole positions', value: driver.achievements.poles, icon: Timer },
  ];

  const scrollToSection = (id: string) => {
    const scroller = scrollerRef.current;
    const target = scroller?.querySelector<HTMLElement>(`#${id}`);
    if (!scroller || !target) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    scroller.scrollTo({
      behavior: reduceMotion ? 'auto' : 'smooth',
      top:
        scroller.scrollTop +
        target.getBoundingClientRect().top -
        scroller.getBoundingClientRect().top,
    });
  };

  return (
    <main
      className={styles.page}
      data-scroll-accent={driver.team.slug}
      style={{ '--driver-accent': driver.team.color } as CSSProperties}
    >
      <aside className={styles.driverStage} aria-label='Driver portrait'>
        <span className={styles.raceNumber} aria-hidden='true'>
          {driver.number}
        </span>
        <div className={styles.portraitGlow} aria-hidden='true' />
        <Image
          src={driver.image}
          alt={`${driver.name} ${driver.surname}`}
          fill
          priority
          sizes='(max-width: 900px) 100vw, 42vw'
          className={styles.portrait}
        />
        <div className={styles.teamLogo}>
          <Image
            src={driver.team.logo}
            alt={`${driver.team.name} logo`}
            fill
            sizes='110px'
          />
        </div>
        <nav className={styles.progress} aria-label='Profile sections'>
          {sections.map((section) => (
            <button
              key={section.id}
              type='button'
              className={
                activeSection === section.id
                  ? styles.progressActive
                  : styles.progressItem
              }
              aria-current={activeSection === section.id ? 'step' : undefined}
              aria-controls={section.id}
              onClick={() => scrollToSection(section.id)}
            >
              <span>{section.number}</span>
              <span>{section.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <section
        ref={scrollerRef}
        className={styles.scroller}
        aria-label='Driver profile sections'
      >
        <section id='profile' className={styles.section} data-driver-section>
          <div className={styles.sectionContent} data-section-content>
            <nav className={styles.breadcrumb} aria-label='Breadcrumb'>
              <Link href='/drivers'>Drivers</Link>
              <span aria-hidden='true'>/</span>
              <span>
                {driver.name} {driver.surname}
              </span>
            </nav>
            <header className={styles.profileHeader}>
              <span className={styles.eyebrow}>
                The driver / {String(driver.number).padStart(2, '0')}
              </span>
              <h1>
                <span className={styles.firstName}>{driver.name}</span>
                {driver.surname}
              </h1>
              <p className={styles.identity}>
                {driver.country}
                <span className={styles.identitySeparator} aria-hidden='true'>
                  /
                </span>
                <Link href={`/teams/${driver.team.slug}`}>
                  {driver.team.name}
                  <ArrowUpRight size={14} aria-hidden='true' />
                </Link>
              </p>
              <p className={styles.tagline}>{driver.description}</p>
            </header>
            <div className={styles.seasonRow}>
              <section
                className={styles.snapshot}
                aria-labelledby='season-snapshot-title'
              >
                <div className={styles.snapshotHeading}>
                  <div>
                    <h2 id='season-snapshot-title'>Season points</h2>
                    <span>2026 season</span>
                  </div>
                  <strong>
                    {totalPoints}
                    <small>PTS</small>
                  </strong>
                </div>
                <div className={styles.snapshotChart}>
                  <SeasonSnapshot
                    results={driver.results}
                    color={driver.team.color}
                  />
                </div>
              </section>
              <section className={styles.stats} aria-label='Career statistics'>
                {stats.map(({ label, value, icon: Icon }) => (
                  <section key={label} className={styles.stat}>
                    <Icon size={25} strokeWidth={1.25} aria-hidden='true' />
                    <strong>{String(value).padStart(2, '0')}</strong>
                    <h2>{label}</h2>
                  </section>
                ))}
              </section>
            </div>
          </div>
        </section>

        <section id='career' className={styles.section} data-driver-section>
          <div className={styles.sectionContent} data-section-content>
            <span className={styles.eyebrow}>The journey / 02</span>
            <h2 className={styles.sectionTitle}>A career built differently</h2>
            <ol className={styles.timeline}>
              {driver.career.map((era) => (
                <li key={era.period}>
                  <div className={styles.timelineCopy}>
                    <span className={styles.accentLabel}>{era.period}</span>
                    <h3>{era.team}</h3>
                    <p>{era.description}</p>
                  </div>
                  <div className={styles.careerImage}>
                    <Image
                      src={era.image}
                      alt={`${era.team} · ${era.period}`}
                      fill
                      sizes='(max-width: 900px) 88vw, 34vw'
                    />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id='legacy'
          className={`${styles.section} ${styles.legacySection}`}
          data-driver-section
        >
          <div className={styles.sectionContent} data-section-content>
            <span className={styles.eyebrow}>Legacy in numbers / 03</span>
            <h2 className={styles.sectionTitle}>A lasting impact</h2>
            <div className={styles.legacyGrid}>
              <section className={styles.performance}>
                <h3>Season performance</h3>
                <DriverPerformance
                  results={driver.results}
                  color={driver.team.color}
                />
              </section>
              <section className={styles.about}>
                <h3>The story</h3>
                <p>{driver.biography}</p>
                <dl>
                  {[
                    ['Born', driver.born],
                    ['Nationality', driver.country],
                    ['F1 debut', driver.debut],
                    ['Race number', `#${driver.number}`],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
              <section className={styles.circuit}>
                <div className={styles.track}>
                  <Image
                    src={`/images/tracks/${driver.circuit.asset}.svg`}
                    alt={`${driver.circuit.name} circuit outline`}
                    fill
                    sizes='(max-width: 900px) 80vw, 22vw'
                  />
                </div>
                <div>
                  <span className={styles.accentLabel}>Signature circuit</span>
                  <h3>{driver.circuit.name}</h3>
                  <p>{driver.circuit.description}</p>
                  <Link href='/races'>
                    Explore the calendar <ArrowRight size={15} />
                  </Link>
                </div>
              </section>
              <div className={styles.moments}>
                {driver.moments.map((moment) => (
                  <article key={moment.title} className={styles.moment}>
                    <Image
                      src={moment.image}
                      alt={moment.title}
                      fill
                      sizes='(max-width: 900px) 88vw, 24vw'
                    />
                    <div>
                      <span className={styles.accentLabel}>{moment.year}</span>
                      <h3>{moment.title}</h3>
                      <p>{moment.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <nav className={styles.driverNav} aria-label='Driver profiles'>
              <Link href={`/drivers/${previous.id}`}>
                <ArrowLeft size={18} />
                <span>
                  <small>Previous driver</small>
                  {previous.surname}
                </span>
              </Link>
              <Link href='/drivers' className={styles.allDrivers}>
                Meet the grid
              </Link>
              <Link href={`/drivers/${next.id}`}>
                <span>
                  <small>Next driver</small>
                  {next.surname}
                </span>
                <ArrowRight size={18} />
              </Link>
            </nav>
          </div>
        </section>
      </section>
    </main>
  );
}
