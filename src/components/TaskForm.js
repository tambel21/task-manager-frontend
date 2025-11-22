import React, { useState } from 'react';
import api from '../api';

export default function TaskForm({ projectId, onCreated }) {
  const [title, setTitle] = useState('');
  const [due, setDue] = useState('');

  async function submit(e) {
    e.preventDefault();
    if (!title) return;
    await api.post('/tasks', { project_id: projectId, title, due_date: due });
    setTitle('');
    setDue('');
    if (onCreated) onCreated();
  }

  return (
    <form onSubmit={submit} className="form-inline">
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title" />
      <input type="date" value={due} onChange={e => setDue(e.target.value)} />
      <button type="submit">Add Task</button>
    </form>
  );
}
