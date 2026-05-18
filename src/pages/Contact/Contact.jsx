import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [inputs, setInputs] = useState({ user: '', mail: '', body: '' });
  const [sent, setSent] = useState(false);

  const handleMessageSubmit = (e) => {
    e.preventDefault();
    if (!inputs.user || !inputs.mail || !inputs.body) return alert('All input values are mandatory.');
    setSent(true);
    setInputs({ user: '', mail: '', body: '' });
  };

  return (
    <div className="container contact-page">
      <h2>Initiate Collaboration</h2>
      {sent ? (
        <div className="status-success">Inquiry transmission state simulated successfully!</div>
      ) : (
        <form onSubmit={handleMessageSubmit} className="contact-validation-form">
          <div className="input-group">
            <label>Name</label>
            <input type="text" value={inputs.user} onChange={e => setInputs({...inputs, user: e.target.value})} />
          </div>
          <div className="input-group">
            <label>Email ID</label>
            <input type="email" value={inputs.mail} onChange={e => setInputs({...inputs, mail: e.target.value})} />
          </div>
          <div className="input-group">
            <label>Message Content</label>
            <textarea value={inputs.body} onChange={e => setInputs({...inputs, body: e.target.value})} />
          </div>
          <button type="submit" className="submit-action-btn">Submit Request</button>
        </form>
      )}
    </div>
  );
};

export default Contact;
