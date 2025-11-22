import React from 'react';

export default function ProjectList({ projects, onSelect, active }) {
  return (
    <ul className="projects">
      {projects.map(p => (
        <li key={p.id} className={active && active.id === p.id ? 'active' : ''} onClick={() => onSelect(p)}>
          <div className="pname">{p.name}</div>
          <div className="pmeta">{p.owner_name || '—'}</div>
        </li>
      ))}
    </ul>
  );
}
