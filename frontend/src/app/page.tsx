'use client';

import { Board } from '@/components/Board';
import styles from './page.module.css';
import { KanbanSquare } from 'lucide-react';

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <KanbanSquare className={styles.logoIcon} size={28} />
          <h1>KanbanFlow</h1>
        </div>
        <p className={styles.subtitle}>Streamline your project workflow</p>
      </header>
      <div className={styles.boardWrapper}>
        <Board />
      </div>
    </main>
  );
}
