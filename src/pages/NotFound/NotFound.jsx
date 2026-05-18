import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="container notfound-page">
      <div className="notfound-card">
        <div className="error-code-container">
          <h1 className="error-code gradient-text">404</h1>
          <div className="glow-orb"></div>
        </div>
        
        <h2 className="notfound-title">Route Path Not Found</h2>
        <p className="notfound-message">
          The application state or view you are trying to access does not exist or has been shifted to a new endpoint layer.
        </p>
        
        <div className="notfound-actions">
          <Link to="/" className="btn-primary-404">
            Return to Core Dashboard
          </Link>
          <Link to="/projects" className="btn-secondary-404">
            View Project Gallery
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
