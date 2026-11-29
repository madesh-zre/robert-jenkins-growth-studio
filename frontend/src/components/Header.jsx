import React, { useState } from 'react';
import styles from './Header.module.css';

export default function Header() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  return <header className={styles.header}>
    <a href="#main-content" className={styles.brand} aria-label="Robert Jenkins Growth Studio home">
      <img src="/assets/robert_jenkins_logo.svg" alt="Robert Jenkins Growth Studio" />
    </a>
    <button className={styles.menuButton} type="button" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen((value) => !value)}>
      {open ? 'Close' : 'Menu'}
    </button>
    <nav id="primary-navigation" className={`${styles.nav} ${open ? styles.open : ''}`} aria-label="Primary navigation">
      <a href="#approach" onClick={closeMenu}>Approach</a>
      <a href="#audience" onClick={closeMenu}>Who it helps</a>
      <a className={styles.navCta} href="#register" onClick={closeMenu}>Get started</a>
    </nav>
  </header>;
}
