import React, { useEffect, useState } from 'react';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';
import TaskList from './components/TaskList';
import api from './api';

export default function App() {
  const [projects, setProjects] = useState([]);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const res = await api.get('/projects');
      setProjects(res.data);
      if (res.data.length) setActiveProject(res.data[0]);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="container">
      <header>
        <h1>Task Manager</h1>
      </header>
      <main className="main">
        <aside className="sidebar">
          <ProjectForm onCreated={load} />
          <ProjectList projects={projects} onSelect={setActiveProject} active={activeProject} />
        </aside>
        <section className="content">
          {activeProject ? <TaskList project={activeProject} /> : <div>Select or create a project</div>}
        </section>
      </main>
    </div>
  );
}
