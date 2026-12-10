'use client';

import { useState, type FormEvent } from 'react';
import { Icon } from '@iconify/react';
import { PERSON } from '@/data/portfolio';

const ROLES = ['Writing', 'Co-Writing', 'Direction', 'Assistant Director'] as const;

export default function ContactForm() {
  const [selectedRoles, setSelectedRoles] = useState<string[]>(['Direction']);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const toggleRole = (role: string) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return;

    setStatus('sending');
    const rolesText = selectedRoles.length > 0 ? selectedRoles.join(', ') : 'General Inquiry';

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
          roles: rolesText,
          _subject: `Portfolio Inquiry (${rolesText}) from ${name.trim()}`,
          message: `Open to work with your team — Roles: ${rolesText}\n\n${message.trim()}`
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
    `Team Collaboration: ${selectedRoles.join(', ') || 'Film Project'}`
  )}&body=${encodeURIComponent(
    `Hi Raja,\n\nName: ${name}\nRoles: ${selectedRoles.join(', ')}\n\n${message}`
  )}`;

  return (
    <form className="contact-form-card" onSubmit={handleSubmit} aria-label="Send an email inquiry">
      <div className="contact-form-head">
        <p className="muted" style={{ margin: '0 0 4px', fontSize: '0.78rem', letterSpacing: '0.1em' }}>
          OPEN TO WORK WITH YOUR TEAM
        </p>
        <h3 className="display-lg" style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.6rem)' }}>
          SEND A DIRECT EMAIL
        </h3>
      </div>

      <div className="role-pills" role="group" aria-label="Select collaboration roles">
        {ROLES.map((role) => {
          const active = selectedRoles.includes(role);
          return (
            <button
              key={role}
              type="button"
              onClick={() => toggleRole(role)}
              aria-pressed={active}
              className={`role-pill ${active ? 'is-active' : ''}`}
            >
              {active && <Icon icon="mdi:check" width={16} height={16} />}
              <span>{role}</span>
            </button>
          );
        })}
      </div>

      <div className="form-row">
        <label className="form-field">
          <span>Your Name</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Producer / Director / Team name"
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
        <span>Project Brief</span>
        <textarea
          rows={3}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your script, shoot dates, or team requirement..."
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
                : 'Send Email ↗'}
          </span>
        </button>

        {status === 'sent' && (
          <p className="form-status is-ok">
            Inquiry sent to <strong>{PERSON.email}</strong>.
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
