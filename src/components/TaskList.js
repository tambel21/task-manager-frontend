import React, { useEffect, useState } from 'react';
import api from '../api';
import TaskForm from './TaskForm';

export default function TaskList({ project }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    load();
  }, [project]);

  async function load() {
    const res = await api.get(`/projects/${project.id}`);
    setTasks(res.data.tasks || []);
  }

  async function remove(id) {
    await api.delete(`/tasks/${id}`);
    load();
  }

  async function toggleStatus(t) {
    const next = t.status === 'done' ? 'todo' : 'done';
    await api.put(`/tasks/${t.id}`, { ...t, status: next });
    load();
  }

  return (
    <div>
      <h2>{project.name}</h2>
      <TaskForm projectId={project.id} onCreated={load} />
      <ul className="tasks">
        {tasks.map(t => (
          <li key={t.id}>
            <div className="task-title">{t.title}</div>
            <div className="task-meta">{t.status} {t.due_date ? `| due ${t.due_date}` : ''}</div>
            <div className="task-actions">
              <button onClick={() => toggleStatus(t)}>{t.status === 'done' ? 'Reopen' : 'Complete'}</button>
              <button onClick={() => remove(t.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
