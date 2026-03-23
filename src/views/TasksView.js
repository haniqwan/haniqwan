import React, { useState } from 'react';
import styles from './views.module.css';

const INITIAL_TASKS = [
  { id: 1, text: 'Review quarterly report', done: false },
  { id: 2, text: 'Send project update email', done: true },
  { id: 3, text: 'Prepare presentation slides', done: false },
  { id: 4, text: 'Schedule team retrospective', done: false },
];

export default function TasksView() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [input, setInput] = useState('');

  const toggle = (id) =>
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input.trim(), done: false }]);
    setInput('');
  };

  const removeTask = (id) => setTasks(tasks.filter(t => t.id !== id));

  const active = tasks.filter(t => !t.done);
  const completed = tasks.filter(t => t.done);

  return (
    <div className={styles.view}>
      <h1 className={styles.heading}>Tasks</h1>

      <div className={styles.tasksLayout}>
        <div className={styles.tasksMain}>
          <form className={styles.form} onSubmit={addTask}>
            <input
              className={styles.input}
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Add a new task…"
            />
            <button className={styles.btn} type="submit">Add</button>
          </form>

          {active.length === 0 ? (
            <p className={styles.placeholder}>No active tasks. All done!</p>
          ) : (
            <ul className={styles.taskList}>
              {active.map(task => (
                <li key={task.id} className={styles.taskItem}>
                  <input
                    type="checkbox"
                    checked={false}
                    onChange={() => toggle(task.id)}
                    className={styles.checkbox}
                  />
                  <span>{task.text}</span>
                  <button className={styles.removeBtn} onClick={() => removeTask(task.id)}>✕</button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <aside className={styles.logbook}>
          <h2 className={styles.logbookHeading}>Logbook</h2>
          {completed.length === 0 ? (
            <p className={styles.logbookEmpty}>Completed tasks will appear here.</p>
          ) : (
            <ul className={styles.logbookList}>
              {completed.map(task => (
                <li key={task.id} className={styles.logbookItem}>
                  <input
                    type="checkbox"
                    checked={true}
                    onChange={() => toggle(task.id)}
                    className={styles.checkbox}
                    title="Unmark as complete"
                  />
                  <span className={styles.logbookText}>{task.text}</span>
                  <button className={styles.removeBtn} onClick={() => removeTask(task.id)}>✕</button>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>
    </div>
  );
}
