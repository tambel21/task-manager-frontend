import React, { useState } from 'react';
import api from '../api';

export default function ProjectForm({ onCreated }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  async function submit(e) {
    e.preventDefault();
    if (!name) return;
    await api.post('/projects', { name, description });
    setName('');
    setDescription('');
    if (onCreated) onCreated();
  }

  return (
    <form onSubmit={submit} className="form">
      <input value={name} onChange={e => setName(e.target.value)} placeholder="New project name" />
      <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Short description" />
      <button type="submit">Create Project</button>
    </form>
  );
}
