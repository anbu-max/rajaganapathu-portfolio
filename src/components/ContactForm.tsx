'use client';

import { useState, type FormEvent } from 'react';
import { Icon } from '@iconify/react';
import { PERSON } from '@/data/portfolio';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return;

    setStatus('sending');

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PERSON.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: name.trim(),
          email: senderEmail.trim(),
          _subject: `Film Inquiry from ${name.trim()}`,
          message: message.trim()
        })
      });

      if (res.ok) {
        setStatus('sent');
        setName('');
        setSenderEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const mailtoFallback = `mailto:${PERSON.email}?subject=${encodeURIComponent(
    `Film Inquiry from ${name || 'Producer / Filmmaker'}`
  )}&body=${encodeURIComponent(`Hi Raja,\n\nName: ${name}\n\n${message}`)}`;

  return (
    <form className="contact-form-card" onSubmit={handleSubmit} aria-label="Send an email inquiry">
      <div className="contact-form-head">
        <p className="muted" style={{ margin: '0 0 4px', fontSize: '0.78rem', letterSpacing: '0.1em' }}>
          OPEN TO DIRECT A MOVIE
        </p>
        <h3 className="display-lg" style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.6rem)' }}>
          LET’S TALK STORY
        </h3>
        <p className="copy-narrow" style={{ margin: '8px 0 0', fontSize: '0.95rem', color: 'var(--ink-muted)' }}>
          Writer &amp; Director — open to talk about directing a movie, writing stories that make
          audiences talk, or working as an assistant director. Looking to produce great cinema with
          an ambitious filmmaker? You’ve found the right person.
        </p>
      </div>

      <div className="form-row">
        <label className="form-field">
          <span>Your Name</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Producer, director, or production house"
          />
        </label>

        <label className="form-field">
          <span>Your Email</span>
          <input
            type="email"
            required
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            placeholder="you@studio.com"
          />
        </label>
      </div>

      <label className="form-field">
        <span>Your Story, Script, or Shoot</span>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell Raja about the film, script stage, shoot dates, or how you'd like to collaborate..."
        />
      </label>

      <div className="form-actions">
        <button type="submit" className="btn-primary" disabled={status === 'sending'}>
          <Icon icon="mdi:send" width={18} height={18} />
          <span>
            {status === 'sending'
              ? 'Sending...'
              : status === 'sent'
                ? 'Sent to Raja ✓'
                : 'Start the Conversation ↗'}
          </span>
        </button>

        {status === 'sent' && (
          <p className="form-status is-ok">
            Message sent to <strong>{PERSON.email}</strong>. Raja replies personally.
          </p>
        )}

        {status === 'error' && (
          <p className="form-status is-err">
            Could not send automatically—{' '}
            <a href={mailtoFallback} style={{ textDecoration: 'underline', fontWeight: 700 }}>
              click here to open your email app
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
