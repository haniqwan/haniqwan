import React, { useState } from 'react';
import styles from './views.module.css';

const INITIAL_NOTES = [
  { id: 1, title: 'Meeting Notes', body: 'Discussed Q2 goals and roadmap priorities.' },
  { id: 2, title: 'Ideas', body: 'Explore new onboarding flow. Simplify dashboard widgets.' },
];

export default function NotesView() {
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [selected, setSelected] = useState(INITIAL_NOTES[0]);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ title: '', body: '' });

  const select = (note) => { setSelected(note); setEditing(false); };

  const startNew = () => {
    setDraft({ title: '', body: '' });
    setSelected(null);
    setEditing(true);
  };

  const saveNote = () => {
    if (!draft.title.trim()) return;
    if (selected) {
      const updated = notes.map(n => n.id === selected.id ? { ...n, ...draft } : n);
      setNotes(updated);
      setSelected({ ...selected, ...draft });
    } else {
      const newNote = { id: Date.now(), ...draft };
      setNotes([...notes, newNote]);
      setSelected(newNote);
    }
    setEditing(false);
  };

  const deleteNote = (id) => {
    const remaining = notes.filter(n => n.id !== id);
    setNotes(remaining);
    setSelected(remaining[0] || null);
    setEditing(false);
  };

  const startEdit = () => {
    setDraft({ title: selected.title, body: selected.body });
    setEditing(true);
  };

  return (
    <div className={styles.view}>
      <h1 className={styles.heading}>Notes</h1>
      <div className={styles.notesLayout}>
        <aside className={styles.notesSidebar}>
          <button className={styles.btn} onClick={startNew}>+ New Note</button>
          <ul className={styles.notesList}>
            {notes.map(note => (
              <li
                key={note.id}
                className={`${styles.notesItem} ${selected?.id === note.id ? styles.selectedNote : ''}`}
                onClick={() => select(note)}
              >
                {note.title}
              </li>
            ))}
          </ul>
        </aside>

        <div className={styles.notesContent}>
          {editing ? (
            <div className={styles.noteEditor}>
              <input
                className={styles.notesTitleInput}
                placeholder="Title"
                value={draft.title}
                onChange={e => setDraft({ ...draft, title: e.target.value })}
              />
              <textarea
                className={styles.notesTextarea}
                placeholder="Write your note…"
                value={draft.body}
                onChange={e => setDraft({ ...draft, body: e.target.value })}
              />
              <div className={styles.noteActions}>
                <button className={styles.btn} onClick={saveNote}>Save</button>
                <button className={styles.btnSecondary} onClick={() => setEditing(false)}>Cancel</button>
              </div>
            </div>
          ) : selected ? (
            <div>
              <h2 className={styles.noteTitle}>{selected.title}</h2>
              <p className={styles.noteBody}>{selected.body}</p>
              <div className={styles.noteActions}>
                <button className={styles.btn} onClick={startEdit}>Edit</button>
                <button className={styles.btnDanger} onClick={() => deleteNote(selected.id)}>Delete</button>
              </div>
            </div>
          ) : (
            <p className={styles.placeholder}>Select a note or create a new one.</p>
          )}
        </div>
      </div>
    </div>
  );
}
