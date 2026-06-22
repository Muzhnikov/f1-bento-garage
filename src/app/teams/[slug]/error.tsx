'use client';

import styles from './page.module.css';

interface ErrorProps {
  error: Error;
  unstable_retry: () => void;
}

export default function TeamsPageError({ error, unstable_retry }: ErrorProps) {
  return (
    <main className={styles.page}>
      <section className={styles.errorPanel}>
        <p className={styles.errorEyebrow}>Team loading failed</p>
        <h1>Could not load team</h1>
        <p className={styles.errorMessage}>{error.message}</p>
        <button
          className={styles.errorButton}
          onClick={() => unstable_retry()}
          type="button"
        >
          Try again
        </button>
      </section>
    </main>
  );
}
