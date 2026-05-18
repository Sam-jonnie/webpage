import React from 'react';
import './ProjectCard.css';

const ProjectCard = ({ project, onDelete }) => {
  return (
    <div className="card-element">
      <div className="card-header">
        <span className="project-tag">{project.category || 'Development'}</span>
        <h3 className="project-title">{project.title}</h3>
      </div>
      <p className="project-desc">{project.desc}</p>
      <div className="card-actions">
        <button className="view-btn" onClick={() => window.open(project.gitLink, '_blank')}>Source View</button>
        <button className="delete-btn" onClick={() => onDelete(project.id)}>Remove</button>
      </div>
    </div>
  );
};

export default ProjectCard;
