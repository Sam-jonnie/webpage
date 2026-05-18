import React from 'react';
import './Blog.css';

const Blog = () => {
  const updates = [
    { id: 1, title: 'Optimizing Virtual Trees', date: 'May 2026', snip: 'How decoupled architectural components preserve render processing times.' },
    { id: 2, title: 'Designing Clean Client Nodes', date: 'April 2026', snip: 'Methods for ensuring clean logic abstraction inside file hierarchies.' }
  ];

  return (
    <div className="container blog-page">
      <h2>Engineering Insights</h2>
      <div className="blog-stream">
        {updates.map(post => (
          <article key={post.id} className="blog-item">
            <small>{post.date}</small>
            <h3>{post.title}</h3>
            <p>{post.snip}</p>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
