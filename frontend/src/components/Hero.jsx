import React from 'react';
import styles from './Hero.module.css';
export default function Hero() {
  return <section className={styles.hero} aria-labelledby="hero-title">
    <div className={styles.inner}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>BUILD A CLEARER NEXT CHAPTER</p>
        <h1 id="hero-title">Practical growth.<br className={styles.desktopBreak} /> Real momentum.</h1>
        <p className={styles.body}>A focused learning experience for people ready to turn good ideas into repeatable progress.</p>
        <a className={styles.cta} href="#register">Join the studio</a>
        <p className={styles.note}>Free introductory session · No commitment</p>
      </div>
      <div className={styles.art}><img src="/assets/growth_hero.png" alt="Growth plan illustration showing a rising progress line and practical playbooks" /></div>
    </div>
  </section>;
}
