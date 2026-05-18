import React from 'react';
import './About.css';

const About = () => {
  const skillsets = ['React.js', 'Node.js', 'MongoDB', 'MySQL', 'JavaScript', 'Python', 'HTML/CSS', 'Git Version Control', 'Bootstrap'];

  return (
    <div className="container about-page">
      <h2>About My Profile</h2>
      <p className="about-bio">I design scalable application structures using single-page-app mechanics. This runtime framework implements proper code abstractions and structured component design rules.</p>
      
      <h3>Technical Strengths</h3>
      <ul className="skills-grid">
        {skillsets.map((skill, index) => (
          <li key={index} className="skill-tag">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default About;
