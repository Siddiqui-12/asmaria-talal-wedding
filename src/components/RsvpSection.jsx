import { useState } from 'react';
import { Check, CheckCircle2, HeartHandshake, MessageCircle, Send } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { useReveal } from '../hooks/useReveal';
import { FiligreeDivider, FloralCorner } from './FloralOrnaments';

const INITIAL_FORM = {
  fullName: '',
  attendance: 'accept',
  guestsCount: '2',
  selectedEvents: ['nikah', 'mehndi', 'barat', 'walima'],
  message: '',
};

export function RsvpSection() {
  const [ref, isVisible] = useReveal();
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState(null);
  const { events, rsvp, couple } = weddingData;

  function toggleEvent(eventId) {
    setForm((prev) => {
      const exists = prev.selectedEvents.includes(eventId);
      const next = exists
        ? prev.selectedEvents.filter((id) => id !== eventId)
        : [...prev.selectedEvents, eventId];
      return { ...prev, selectedEvents: next };
    });
  }

  function buildWhatsAppUrl(data) {
    const eventNames = events
      .filter((ev) => data.selectedEvents.includes(ev.id))
      .map((ev) => ev.title)
      .join(', ');

    const attendanceLabel =
      data.attendance === 'accept' ? 'Joyfully Accept' : 'Regretfully Decline';

    const lines = [
      `Assalamu Alaikum ${rsvp.contactName},`,
      `RSVP for the Wedding of ${couple.brideEnglish} & ${couple.groomEnglish}:`,
      `Guest Name: ${data.fullName}`,
      `Attendance: ${attendanceLabel}`,
      `Number of Guests: ${data.attendance === 'accept' ? data.guestsCount : '0'}`,
      data.attendance === 'accept' ? `Wedding Functions: ${eventNames}` : null,
      data.message ? `Message / Dua: ${data.message}` : null,
    ].filter(Boolean);

    return `https://wa.me/${rsvp.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.fullName.trim()) {
      setError('Please enter your full name so our family knows who is responding.');
      return;
    }
    if (form.attendance === 'accept' && form.selectedEvents.length === 0) {
      setError('Please select at least one wedding function you plan to attend.');
      return;
    }

    const cleaned = {
      ...form,
      fullName: form.fullName.trim(),
      message: form.message.trim(),
    };
    const whatsappUrl = buildWhatsAppUrl(cleaned);

    setError('');
    setSubmittedData({
      ...cleaned,
      whatsappUrl,
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <section
      id="rsvp"
      ref={ref}
      className={`section-band reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="rsvp-heading"
    >
      <div className="container">
        <div className="rsvp-card">
          <FloralCorner className="card-floral card-floral--tr" flip />
          <FloralCorner className="card-floral card-floral--bl" />

          <div className="section-header">
            <p className="section-eyebrow">Kindly Reply</p>
            <h2 id="rsvp-heading" className="section-title">
              R.S.V.P
            </h2>
            <p className="section-subtitle">{rsvp.subtitle}</p>
            <p className="rsvp-deadline">{rsvp.deadline}</p>
            <FiligreeDivider />
          </div>

          {submittedData ? (
            <div className="rsvp-confirmation" role="status" aria-live="polite">
              <div className="rsvp-confirm-icon">
                <CheckCircle2 size={34} strokeWidth={1.5} />
              </div>
              <p className="urdu-text rsvp-confirm-urdu" lang="ur" dir="rtl">
                جزاک اللہ خیراً
              </p>
              <h3 className="rsvp-confirm-title">
                Your WhatsApp RSVP Is Ready, {submittedData.fullName}
              </h3>
              <p className="rsvp-confirm-copy">
                Your pre-filled RSVP message has been prepared for{' '}
                <strong>{rsvp.contactName}</strong> ({rsvp.phoneDisplay}). Please press{' '}
                <strong>Send</strong> in WhatsApp to complete your RSVP.
              </p>

              <div className="rsvp-summary-box">
                <div>
                  <span>Guest Name</span>
                  <strong>{submittedData.fullName}</strong>
                </div>
                <div>
                  <span>Attendance</span>
                  <strong>
                    {submittedData.attendance === 'accept'
                      ? 'Joyfully Accept'
                      : 'Regretfully Decline'}
                  </strong>
                </div>
                {submittedData.attendance === 'accept' && (
                  <>
                    <div>
                      <span>Number of Guests</span>
                      <strong>
                        {submittedData.guestsCount}{' '}
                        {submittedData.guestsCount === '1' ? 'Guest' : 'Guests'}
                      </strong>
                    </div>
                    <div>
                      <span>Wedding Functions</span>
                      <strong>
                        {events
                          .filter((ev) => submittedData.selectedEvents.includes(ev.id))
                          .map((ev) => ev.title)
                          .join(' • ')}
                      </strong>
                    </div>
                  </>
                )}
                {submittedData.message && (
                  <div>
                    <span>Message / Dua</span>
                    <strong>“{submittedData.message}”</strong>
                  </div>
                )}
              </div>

              <div className="rsvp-confirm-actions">
                <a
                  href={submittedData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle size={15} strokeWidth={1.6} />
                  <span>Open WhatsApp to Send</span>
                </a>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setSubmittedData(null)}
                >
                  Edit Response
                </button>
              </div>
            </div>
          ) : (
            <form className="rsvp-form" onSubmit={handleSubmit} noValidate>
              {/* Attendance Toggle */}
              <div className="rsvp-attendance-toggle" role="radiogroup" aria-label="Attendance">
                <button
                  type="button"
                  role="radio"
                  aria-checked={form.attendance === 'accept'}
                  className={`attendance-option ${
                    form.attendance === 'accept' ? 'attendance-option--active' : ''
                  }`}
                  onClick={() => setForm((prev) => ({ ...prev, attendance: 'accept' }))}
                >
                  <HeartHandshake size={17} strokeWidth={1.6} />
                  <span>Joyfully Accept</span>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={form.attendance === 'decline'}
                  className={`attendance-option ${
                    form.attendance === 'decline' ? 'attendance-option--active' : ''
                  }`}
                  onClick={() => setForm((prev) => ({ ...prev, attendance: 'decline' }))}
                >
                  <span>Regretfully Decline</span>
                </button>
              </div>

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="rsvp-name">Guest Full Name *</label>
                  <input
                    id="rsvp-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="rsvp-guests">Number of Guests</label>
                  <select
                    id="rsvp-guests"
                    value={form.guestsCount}
                    disabled={form.attendance === 'decline'}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, guestsCount: e.target.value }))
                    }
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6+">6+ Guests (Family)</option>
                  </select>
                </div>
              </div>

              {form.attendance === 'accept' && (
                <div className="form-field">
                  <span className="field-label">Wedding Functions</span>
                  <div className="event-check-grid event-check-grid--four">
                    {events.map((ev) => {
                      const checked = form.selectedEvents.includes(ev.id);
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          aria-pressed={checked}
                          className={`event-check-pill ${
                            checked ? 'event-check-pill--checked' : ''
                          }`}
                          onClick={() => toggleEvent(ev.id)}
                        >
                          <span className="check-box" aria-hidden="true">
                            {checked && <Check size={12} strokeWidth={2.5} />}
                          </span>
                          <span>
                            <strong>{ev.title}</strong>
                            <small>{ev.date}</small>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="form-field">
                <label htmlFor="rsvp-note">Optional Message or Dua</label>
                <textarea
                  id="rsvp-note"
                  rows="3"
                  placeholder={`Write a warm dua or message for ${couple.brideEnglish} & ${couple.groomEnglish}...`}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                />
              </div>

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="btn-primary rsvp-submit-btn">
                <span>Confirm Your RSVP</span>
                <Send size={15} strokeWidth={1.6} />
              </button>

              <p className="rsvp-whatsapp-hint">
                Opens WhatsApp to send your RSVP to <strong>{rsvp.contactName}</strong> (
                {rsvp.phoneDisplay}).
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
