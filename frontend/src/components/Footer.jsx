import React from 'react';
import styles from './Footer.module.css';
export default function Footer() {
  return <footer className={styles.footer}>
    <small>© 2026 Robert Jenkins Growth Studio</small>
    <nav aria-label="Footer navigation"><a id="privacy" href="#privacy">Privacy</a><a href="mailto:hello@robertjenkins.example">Contact</a></nav>
  </footer>;
}
