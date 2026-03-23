import React from 'react';
import styles from './views.module.css';

export default function DashboardView() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className={styles.view}>
      <h1 className={styles.heading}>Dashboard</h1>
      <p className={styles.subheading}>{today}</p>

      <div className={styles.grid}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Tasks Due Today</h2>
          <p className={styles.cardStat}>3</p>
        </div>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Upcoming Events</h2>
          <p className={styles.cardStat}>5</p>
        </div>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Notes</h2>
          <p className={styles.cardStat}>12</p>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Today's Agenda</h2>
        <ul className={styles.list}>
          <li className={styles.listItem}>9:00 AM — Team standup</li>
          <li className={styles.listItem}>11:00 AM — Review project proposal</li>
          <li className={styles.listItem}>2:00 PM — Client call</li>
          <li className={styles.listItem}>4:30 PM — Weekly wrap-up</li>
        </ul>
      </div>
    </div>
  );
}
