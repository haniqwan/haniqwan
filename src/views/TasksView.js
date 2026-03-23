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

  return (
    <div className={styles.view}>
      <h1 className={styles.heading}>Tasks</h1>

      <form className={styles.form} onSubmit={addTask}>
        <input
          className={styles.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a new task…"
        />
        <button className={styles.btn} type="submit">Add</button>
      </form>

      <ul className={styles.taskList}>
        {tasks.map(task => (
          <li key={task.id} className={styles.taskItem}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggle(task.id)}
              className={styles.checkbox}
            />
            <span className={task.done ? styles.done : ''}>{task.text}</span>
            <button className={styles.removeBtn} onClick={() => removeTask(task.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
