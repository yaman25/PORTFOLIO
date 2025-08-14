import React, { useState } from 'react';
import '../styles/Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    alert('Message sent!');
    setForm({ name: '', email: '', message: '' });
  };
  return (
    <section className="contact-section" id="contact">
      <h2>Contact</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" name="name" value={form.name} onChange={handleChange} required />
        <input type="email" placeholder="Email" name="email" value={form.email} onChange={handleChange} required />
        <textarea placeholder="Message" name="message" value={form.message} onChange={handleChange} rows={5} required />
        <button type="submit" className="contact-submit">SEND MESSAGE</button>
      </form>
    </section>
  );
};

export default Contact;
