import React from 'react';
import styles from './Approach.module.css';
const cards = [
  ['icon_clarity.svg', 'Find your focus', 'Replace scattered priorities with a clear starting point.'],
  ['icon_momentum.svg', 'Build momentum', 'Work in small, consistent steps with measurable progress.'],
  ['icon_support.svg', 'Learn together', 'Get thoughtful feedback and a supportive peer network.'],
];
export default function Approach() {
  return <section id="approach" className={styles.section} aria-labelledby="approach-title">
    <p className={styles.eyebrow}>THE APPROACH</p>
    <h2 id="approach-title">A practical framework for what comes next</h2>
    <ul className={styles.cards}>{cards.map(([icon, title, description], index) => <li className={styles.card} key={title}>
      <span className={styles.icon}><img src={`/assets/${icon}`} alt="" /></span>
      <span className={styles.number} aria-hidden="true">{index + 1}</span>
      <h3>{title}</h3><p>{description}</p>
    </li>)}</ul>
  </section>;
}
