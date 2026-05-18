import React, { useState, useEffect } from 'react';
import ProjectCard from '../../components/ProjectCard/ProjectCard.jsx';
import './Projects.css';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProject, setEditingProject] = useState(null);
  const [form, setForm] = useState({ title: '', desc: '', category: 'Web Application' });

  // API Integration: Fetch Live GitHub Repositories
  useEffect(() => {
    const fetchGitHubRepos = async () => {
      try {
        // Tip: Replace 'octocat' with your actual GitHub username to pull your personal repositories!
        const response = await fetch('https://github.com');
        if (!response.ok) throw new Error('Network error fetching GitHub data.');
        const data = await response.json();
        
        const githubProjects = data.map((repo) => ({
          id: repo.id,
          title: repo.name,
          desc: repo.description || 'No description provided for this repository.',
          category: repo.language || 'Open Source'
        }));
        
        setProjects(githubProjects);
      } catch (error) {
        console.error("API error, falling back to mock data:", error);
        setProjects([
          { id: 1, title: 'Social Media Page', desc: 'Interactive image container with upload, comments, and like functionality.', category: 'Entertainment', gitLink: 'https://github.com/Sam-jonnie/task1/commit/db226cf2b2339cd982e91e28f6e37b03e162acd7#diff-8cede2c3bcd6abac99da0c7e00f50e9292c462b6198157f87e6401a23cb5c7d7' },
          { id: 2, title: 'Traffic Light Controller', desc: 'A simple Traffic Light applications.', category: 'Technology', gitLink: 'https://github.com/Sam-jonnie/task1/commit/db226cf2b2339cd982e91e28f6e37b03e162acd7#diff-f6c5421ab47f1b37a5b8b63abab63ca3f1fdc043b50a506938f8a3b7f28cb1e7' },
          { id: 3, title: ' Routing with Nested Menu', desc: 'Routing in React with multiple menus and nested routing, along with a good UI', category: 'Application', gitLink: 'https://github.com/Sam-jonnie/task1/commit/db226cf2b2339cd982e91e28f6e37b03e162acd7#diff-8cede2c3bcd6abac99da0c7e00f50e9292c462b6198157f87e6401a23cb5c7d7' },
          { id: 4, title: 'API Integration', desc: 'fetching and displaying user data from an API and implement navigation using the useParams hook.', category: 'Technology', gitLink: 'https://github.com/Sam-jonnie/task1/commit/db226cf2b2339cd982e91e28f6e37b03e162acd7#diff-910820d9a27329e355036cc0658a52bdf932143964b52def6fb25347147390ab' },
          { id: 5, title: 'Mini Chat Application', desc: 'A simple mini chat application using React.js and manage user input and messages using the useState hook.', category: 'Entertainment', gitLink: 'https://github.com/Sam-jonnie/task1/commit/db226cf2b2339cd982e91e28f6e37b03e162acd7#diff-8148885827fd870e6da5a9afe670960e11b2491d5164bcc8544c0456e3d74a2c' },
          { id: 6, title: 'Tic-Tac-Toe Game', desc: 'A classic Tic-Tac-Toe game implemented in React.js.', category: 'Entertainment', gitLink: 'https://github.com/Sam-jonnie/task1/commit/db226cf2b2339cd982e91e28f6e37b03e162acd7#diff-258bc54ae487191695d22797637f2512e282bf6b755fe61624bc7bc53f393223' },
          { id: 7, title: 'e-shopping', desc: 'An e-commerce platform for online shopping.', category: 'Shopping', gitLink: 'https://github.com/Sam-jonnie/task1/commit/db226cf2b2339cd982e91e28f6e37b03e162acd7#diff-d3a6d1fcdcb3d6d4a3ba6887a5149692eacfc7397d241279ca3fdc88d0d927c5' },
          { id: 8, title: 'Custom webpage', desc: 'Fetching and displaying user data from an API by implementing Axios and Custom Hooks in React.', category: 'Cloud', gitLink: 'https://github.com/Sam-jonnie/task1/commit/db226cf2b2339cd982e91e28f6e37b03e162acd7#diff-28a433ccf662b9eb79241a2776780ef7e5799363189f9f9dadc33e8a6f615d00' },
          { id: 9, title: 'Interactive-webpage', desc: 'React application that displays user data in a table format by fetching data from an API link.', category: 'Cloud', gitLink: 'https://github.com/Sam-jonnie/task1/commit/db226cf2b2339cd982e91e28f6e37b03e162acd7#diff-84d3c248f04f8e12b3da56d5b337fb0172f86ee75a0a15511970dd72dabee7e0' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubRepos();
  }, []);

  // CRUD: Create Handler
  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.title || !form.desc) return alert('Please enter both title and description.');
    
    const createdItem = { id: Date.now(), ...form };
    setProjects([createdItem, ...projects]);
    setForm({ title: '', desc: '', category: 'Web Application' });
  };

  // CRUD: Update Form Modal Opener
  const openEditModal = (project) => {
    setEditingProject(project);
  };

  // CRUD: Update Save Handler
  const handleUpdate = (e) => {
    e.preventDefault();
    setProjects(projects.map(p => p.id === editingProject.id ? editingProject : p));
    setEditingProject(null);
  };

  // CRUD: Delete Handler
  const handleDelete = (id) => {
    setProjects(projects.filter(item => item.id !== id));
  };

  if (loading) return <div className="loading-state">Syncing live GitHub repository payloads...</div>;

  return (
    <div className="container projects-page">
      <h2>Project Portfolio Gallery</h2>
      
      {/* Creation UI Box */}
      <form onSubmit={handleCreate} className="project-submission-form">
        <h3>Publish Project Artifact</h3>
        <input type="text" placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
        <textarea placeholder="Write documentation breakdown..." value={form.desc} onChange={e => setForm({...form, desc: e.target.value})} />
        <button type="submit">Deploy Workspace</button>
      </form>

      {/* Main Grid View */}
      <div className="projects-layout-grid">
        {projects.map(project => (
          <div key={project.id} className="project-card-container">
            <ProjectCard project={project} onDelete={handleDelete} />
            <button className="edit-trigger-btn" onClick={() => openEditModal(project)}>Edit Configuration</button>
          </div>
        ))}
      </div>

      {/* CRUD: Interactive Modal Overlay for Update Functionality */}
      {editingProject && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Modify Project Metadata</h3>
            <form onSubmit={handleUpdate}>
              <div className="form-group">
                <label>Project Title</label>
                <input type="text" value={editingProject.title} onChange={e => setEditingProject({...editingProject, title: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={editingProject.desc} onChange={e => setEditingProject({...editingProject, desc: e.target.value})} />
              </div>
              <div className="modal-actions">
                <button type="submit" className="save-btn">Save System Changes</button>
                <button type="button" className="cancel-btn" onClick={() => setEditingProject(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
