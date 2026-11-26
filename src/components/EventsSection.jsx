import { useState } from 'react';
import { Calendar, CalendarPlus, Clock, MapPin, Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { useReveal } from '../hooks/useReveal';
import { FiligreeDivider } from './FloralOrnaments';

function downloadCalendarEvent(eventItem) {
  const { couple } = weddingData;
  const timingsText = eventItem.timings.map((slot) => `${slot.label}: ${slot.value}`).join(' | ');
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Asmaria Fatima & Talal Uzair Wedding//EN',
    'BEGIN:VEVENT',
    `UID:${eventItem.id}-asmaria-fatima-talal-uzair@wedding`,
    `DTSTART;TZID=Asia/Karachi:${eventItem.calendar.start}`,
    `DTEND;TZID=Asia/Karachi:${eventItem.calendar.end}`,
    `SUMMARY:${couple.brideEnglish} & ${couple.groomEnglish} — ${eventItem.title}`,
    `LOCATION:${eventItem.venue}, ${eventItem.address}`,
    `DESCRIPTION:${eventItem.tag}. ${timingsText}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${eventItem.id}-asmaria-fatima-talal-uzair.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function EventsSection() {
  const [ref, isVisible] = useReveal();
  const [activeFilter, setActiveFilter] = useState('all');
  const { events } = weddingData;

  const visibleEvents =
    activeFilter === 'all' ? events : events.filter((ev) => ev.id === activeFilter);

  return (
    <section
      id="events"
      ref={ref}
      className={`section-band section-band--ivory-deep reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="events-heading"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Wedding Itinerary</p>
          <h2 id="events-heading" className="section-title">
            Wedding Functions
          </h2>
          <p className="section-subtitle">
            Join us in Karachi as we celebrate these blessed moments with prayers, family, and joy.
          </p>
          <FiligreeDivider />
        </div>

        {/* Filter pills */}
        <div className="event-filters" role="tablist" aria-label="Filter wedding functions">
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            className={`filter-pill ${activeFilter === 'all' ? 'filter-pill--active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Functions
          </button>
          {events.map((ev) => (
            <button
              key={ev.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === ev.id}
              className={`filter-pill ${activeFilter === ev.id ? 'filter-pill--active' : ''}`}
              onClick={() => setActiveFilter(ev.id)}
            >
              {ev.title}
            </button>
          ))}
        </div>

        <div className={`events-grid ${visibleEvents.length === 1 ? 'events-grid--single' : ''}`}>
          {visibleEvents.map((eventItem, index) => (
            <article
              key={eventItem.id}
              className={`event-card ${eventItem.featured ? 'event-card--featured' : ''}`}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <div className="event-image-wrap">
                <img
                  src={eventItem.image}
                  alt={eventItem.imageAlt}
                  className="event-image"
                  loading="lazy"
                />
              </div>

              <div className="event-card-top">
                <span className="event-tag">{eventItem.tag}</span>
                {eventItem.featured && (
                  <span className="event-featured-badge">
                    <Sparkles size={12} /> Key Ceremony
                  </span>
                )}
              </div>

              <h3 className="event-title">{eventItem.title}</h3>
              <p className="urdu-text event-title-ur" lang="ur" dir="rtl">
                {eventItem.urduTitle}
              </p>

              <div className="event-divider" aria-hidden="true" />

              <ul className="event-details-list">
                <li>
                  <Calendar size={16} strokeWidth={1.6} className="event-icon" />
                  <div>
                    <strong>
                      {eventItem.day}, {eventItem.date}
                    </strong>
                  </div>
                </li>

                <li>
                  <Clock size={16} strokeWidth={1.6} className="event-icon" />
                  <div className="event-timings-stack">
                    {eventItem.timings.map((slot) => (
                      <div key={slot.label} className="event-timing-row">
                        <span className="event-timing-label">{slot.label}:</span>{' '}
                        <strong>{slot.value}</strong>
                      </div>
                    ))}
                  </div>
                </li>

                <li>
                  <MapPin size={16} strokeWidth={1.6} className="event-icon" />
                  <div>
                    <strong>{eventItem.venue}</strong>
                    <span>{eventItem.address}</span>
                  </div>
                </li>
              </ul>

              <div className="event-actions">
                <a
                  href={eventItem.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <MapPin size={15} strokeWidth={1.6} />
                  <span>Directions</span>
                </a>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => downloadCalendarEvent(eventItem)}
                >
                  <CalendarPlus size={15} strokeWidth={1.6} />
                  <span>Save Date</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
