import React, { useState } from 'react';
import DashboardView from './views/DashboardView';
import TasksView from './views/TasksView';
import CalendarView from './views/CalendarView';
import NotesView from './views/NotesView';
import styles from './App.module.css';

const VIEWS = ['Dashboard', 'Tasks', 'Calendar', 'Notes'];

export default function App() {
  const [activeView, setActiveView] = useState('Dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'Dashboard': return <DashboardView />;
      case 'Tasks':     return <TasksView />;
      case 'Calendar':  return <CalendarView />;
      case 'Notes':     return <NotesView />;
      default:          return <DashboardView />;
    }
  };

  return (
    <div className={styles.app}>
      <nav className={styles.nav}>
        <span className={styles.logo}>Planner</span>
        <ul className={styles.navList}>
          {VIEWS.map(view => (
            <li key={view}>
              <button
                className={`${styles.navBtn} ${activeView === view ? styles.active : ''}`}
                onClick={() => setActiveView(view)}
              >
                {view}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <main className={styles.main}>
        {renderView()}
      </main>
    </div>
  );
}
