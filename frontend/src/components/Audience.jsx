import React from 'react';
import styles from './Audience.module.css';
export default function Audience() {
  return <section id="audience" className={styles.section} aria-labelledby="audience-title">
    <p className={styles.eyebrow}>WHO IT HELPS</p>
    <h2 id="audience-title">For ambitious builders and independent teams</h2>
    <p className={styles.body}>Early-stage founders · Freelancers · Small business teams</p>
  </section>;
}
