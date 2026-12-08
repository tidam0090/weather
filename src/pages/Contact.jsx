import { useState } from 'react';
import { Mail, Send } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  function handleChange(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
    setSubmitted(false);
  }
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  }

  return <section className="contact-layout"><div className="contact-copy"><p className="eyebrow">GET IN TOUCH</p><h1>We'd love to<br /><span className="gradient-text">hear from you.</span></h1><p className="page-intro">Have feedback, spotted something that could be better, or just want to say hello? Send a message using the form.</p><div className="contact-detail"><span className="stack-icon"><Mail size={20} /></span><div><strong>Made for curious minds</strong><p>This demo form runs in your browser and does not send data to a server.</p></div></div></div>
    <form className="contact-form panel" onSubmit={handleSubmit}>
      <h2>Send a message</h2>
      <div className="form-field"><label htmlFor="name">Name</label><input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" value={form.name} onChange={handleChange} required /></div>
      <div className="form-field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required /></div>
      <div className="form-field"><label htmlFor="message">Message</label><textarea id="message" name="message" rows="5" placeholder="What would you like to tell us?" value={form.message} onChange={handleChange} required /></div>
      <button className="submit-button" type="submit">Send message <Send size={16} /></button>
      {submitted && <p className="success-message" role="status">Thanks, {form.name || 'there'}! Your message has been received in this demo.</p>}
    </form></section>;
}
