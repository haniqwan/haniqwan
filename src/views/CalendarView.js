import React, { useState } from 'react';
import styles from './views.module.css';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];

export default function CalendarView() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const isToday = (d) =>
    d === now.getDate() && month === now.getMonth() && year === now.getFullYear();

  return (
    <div className={styles.view}>
      <h1 className={styles.heading}>Calendar</h1>

      <div className={styles.calHeader}>
        <button className={styles.calNavBtn} onClick={prevMonth}>‹</button>
        <span className={styles.calMonth}>{MONTHS[month]} {year}</span>
        <button className={styles.calNavBtn} onClick={nextMonth}>›</button>
      </div>

      <div className={styles.calGrid}>
        {DAYS.map(d => (
          <div key={d} className={styles.calDayName}>{d}</div>
        ))}
        {cells.map((d, i) => (
          <div
            key={i}
            className={`${styles.calCell} ${d && isToday(d) ? styles.today : ''} ${!d ? styles.empty : ''}`}
          >
            {d}
          </div>
        ))}
      </div>
    </div>
  );
}
