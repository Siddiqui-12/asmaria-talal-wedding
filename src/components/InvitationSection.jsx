import { useEffect, useState } from 'react';
import { weddingData } from '../data/weddingData';
import { useReveal } from '../hooks/useReveal';
import { FiligreeDivider } from './FloralOrnaments';

function getTimeRemaining(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, hasPassed: diff === 0 };
}

function getGuestNameFromUrl() {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('guest')?.trim() || '';
  return raw.slice(0, 60);
}

export function InvitationSection() {
  const [ref, isVisible] = useReveal();
  const [countdown, setCountdown] = useState(() =>
    getTimeRemaining(weddingData.couple.nikahIsoDate)
  );
  const guestName = getGuestNameFromUrl();
  const { invitation, couple } = weddingData;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getTimeRemaining(couple.nikahIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [couple.nikahIsoDate]);

  const countdownUnits = [
    { label: 'Days', value: String(countdown.days).padStart(2, '0') },
    { label: 'Hours', value: String(countdown.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(countdown.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(countdown.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="invitation"
      ref={ref}
      className={`section-band reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="invitation-heading"
    >
      <div className="container">
        <div className="invitation-card">
          <p className="urdu-text invitation-salam" lang="ur" dir="rtl">
            {invitation.urduGreeting}
          </p>

          <p className="section-eyebrow">{invitation.eyebrow}</p>
          <h2 id="invitation-heading" className="section-title">
            {guestName ? `Dear ${guestName}` : invitation.greetingFallback}
          </h2>

          <p className="invitation-lead">{invitation.leadLine}</p>

          <div className="parents-grid">
            <div className="parent-block">
              <span className="parent-label">{invitation.brideParents.label}</span>
              <h3 className="parent-names">{invitation.brideParents.names}</h3>
              <p className="parent-relation">{invitation.brideParents.relation}</p>
              <p className="parent-child">
                {couple.brideEnglish}{' '}
                <span className="urdu-inline" lang="ur" dir="rtl">
                  ({couple.brideUrdu})
                </span>
              </p>
            </div>

            <div className="parents-amp" aria-hidden="true">
              <span>&amp;</span>
            </div>

            <div className="parent-block">
              <span className="parent-label">{invitation.groomParents.label}</span>
              <h3 className="parent-names">{invitation.groomParents.names}</h3>
              <p className="parent-relation">{invitation.groomParents.relation}</p>
              <p className="parent-child">
                {couple.groomEnglish}{' '}
                <span className="urdu-inline" lang="ur" dir="rtl">
                  ({couple.groomUrdu})
                </span>
              </p>
            </div>
          </div>

          <FiligreeDivider />

          <p className="invitation-note">{invitation.note}</p>

          {/* Live Countdown to Nikah */}
          <div className="countdown-block" aria-label="Countdown to the Nikah Ceremony">
            <p className="countdown-label">
              {countdown.hasPassed ? 'Celebrating Together Today' : 'Counting Down To Our Nikah'}
            </p>
            <div className="countdown-grid">
              {countdownUnits.map((unit) => (
                <div className="countdown-cell" key={unit.label}>
                  <span className="countdown-value">{unit.value}</span>
                  <span className="countdown-unit">{unit.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

