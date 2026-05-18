import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="container home-page">
      <div className="hero-content">
        <h1>Engineering Modern Web Applications</h1>
        <p>Welcome to my dedicated project showcase portfolio dashboard. Built seamlessly using declarative functional programming models.</p>
        <div className="hero-buttons">
          <Link to="/projects" className="btn-primary">Explore Projects</Link>
          <Link to="/contact" className="btn-secondary">Let's Talk</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
