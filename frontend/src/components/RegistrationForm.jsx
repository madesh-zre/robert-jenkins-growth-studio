import React, { useState } from 'react';
import styles from './RegistrationForm.module.css';

const API_URL = import.meta.env.VITE_REGISTRATION_API_URL || 'http://127.0.0.1:8765/api/register';
export default function RegistrationForm() {
  const [fields, setFields] = useState({ name: '', email: '', organisation: '', consent: false });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  function update(name, value) {
    setFields((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: '' }));
    if (status !== 'idle') { setStatus('idle'); setMessage(''); }
  }
  function validate() {
    const next = {};
    const name = fields.name.trim();
    if (!name) next.name = 'Please enter your full name.';
    else if (name.length < 2 || name.length > 80) next.name = 'Name must be between 2 and 80 characters.';
    if (!fields.email.trim()) next.email = 'Please enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = 'Enter a valid email address.';
    if (fields.organisation.length > 100) next.organisation = 'Organisation must be 100 characters or fewer.';
    if (!fields.consent) next.consent = 'Please agree to be contacted.';
    return next;
  }
  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus('invalid');
      setMessage('Please review the highlighted fields.');
      const first = Object.keys(nextErrors)[0];
      document.getElementById(first === 'name' ? 'full-name' : first)?.focus();
      return;
    }
    setStatus('loading'); setMessage('');
    try {
      const response = await fetch(API_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: fields.name.trim(), email: fields.email.trim(), organisation: fields.organisation.trim(), consent: fields.consent }),
      });
      if (!response.ok) throw new Error('Registration request failed');
      setStatus('success'); setMessage('Thanks — your interest has been recorded.');
      setFields({ name: '', email: '', organisation: '', consent: false });
    } catch {
      setStatus('error'); setMessage("We couldn't submit your request. Please try again.");
    }
  }
  return <section id="register" className={styles.section} aria-labelledby="registration-title">
    <div className={styles.intro}><p className={styles.eyebrow}>SAVE YOUR PLACE</p><h2 id="registration-title">Join the next growth studio introduction</h2></div>
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}><label htmlFor="full-name">Full name *</label><input id="full-name" name="name" autoComplete="name" value={fields.name} onChange={(e) => update('name', e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />{errors.name && <span id="name-error" className={styles.error}>{errors.name}</span>}</div>
      <div className={styles.field}><label htmlFor="email">Email address *</label><input id="email" name="email" type="email" autoComplete="email" value={fields.email} onChange={(e) => update('email', e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />{errors.email && <span id="email-error" className={styles.error}>{errors.email}</span>}</div>
      <div className={styles.field}><label htmlFor="organisation">Organisation (optional)</label><input id="organisation" name="organisation" autoComplete="organization" maxLength="100" value={fields.organisation} onChange={(e) => update('organisation', e.target.value)} aria-invalid={Boolean(errors.organisation)} aria-describedby={errors.organisation ? 'organisation-error' : undefined} />{errors.organisation && <span id="organisation-error" className={styles.error}>{errors.organisation}</span>}</div>
      <div className={styles.consent}><input id="consent" name="consent" type="checkbox" checked={fields.consent} onChange={(e) => update('consent', e.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} /><label htmlFor="consent">I agree to be contacted about the studio.</label></div>
      {errors.consent && <span id="consent-error" className={styles.error}>{errors.consent}</span>}
      <button type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Submitting…' : 'Register interest'}</button>
      <p className={styles.message} role="status" aria-live="polite">{message}</p>
    </form>
  </section>;
}
