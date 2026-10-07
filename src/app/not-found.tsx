import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The requested F1 Bento Garage page could not be found.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFoundPage() {
  return (
    <main className={styles.page}>
      <div className={styles.headerMark}>
        <span className={styles.markLine} />
        <span>Built to win</span>
        <span className={styles.markLine} />
      </div>

      <section className={styles.copy}>
        <p className={styles.eyebrow}>Garage route | lost</p>

        <h1 className={styles.code}>
          <span className={styles.codeSolid}>4</span>
          <span className={styles.codeOutline}>0</span>
          <span className={styles.codeSolid}>4</span>
        </h1>

        <h2 className={styles.title}>Page not found</h2>

        <div className={styles.description}>
          <p>Looks like you&apos;ve taken a wrong turn.</p>
          <p>Even the best drivers sometimes miss the apex.</p>
          <p className={styles.highlight}>Let&apos;s get you back on track.</p>
        </div>

        <div className={styles.actions}>
          <Link href='/' className={styles.primaryAction}>
            Back to home
          </Link>
          <Link href='/teams/redbull' className={styles.secondaryAction}>
            Open garage
          </Link>
        </div>
      </section>

      <section className={styles.visual} aria-hidden='true'>
        <div className={styles.pointingWrap}>
          <Image
            src='/images/404/max-pointing.png'
            alt=''
            fill
            sizes='(max-width: 768px) min(52vw, 230px, 30dvh), min(26vw, 450px, 56dvh)'
            className={styles.pointingImage}
          />
        </div>

        <div className={styles.glassesWrap}>
          <Image
            src='/images/404/max-glasses.png'
            alt=''
            fill
            sizes='(max-width: 768px) min(52vw, 230px, 30dvh), min(38vw, 620px, 64dvh)'
            className={styles.glassesImage}
            preload
          />
        </div>
      </section>
    </main>
  );
}
