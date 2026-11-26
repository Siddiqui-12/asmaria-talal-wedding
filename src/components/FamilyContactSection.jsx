import { MessageCircle, Phone } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { useReveal } from '../hooks/useReveal';
import { FiligreeDivider, IslamicMedallion } from './FloralOrnaments';

export function FamilyContactSection() {
  const [ref, isVisible] = useReveal();
  const { invitation, rsvpContacts, familySignature, islamic, couple } = weddingData;

  return (
    <>
      <section
        id="family"
        ref={ref}
        className={`section-band section-band--ivory-deep reveal ${isVisible ? 'reveal--visible' : ''}`}
        aria-labelledby="family-heading"
      >
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Awaiting Your Arrival</p>
            <h2 id="family-heading" className="section-title">
              RSVP Contacts &amp; Families
            </h2>
            <p className="urdu-text family-urdu-sub" lang="ur" dir="rtl">
              منتظرِ تشریف آوری
            </p>
            <FiligreeDivider />
          </div>

          {/* Bride & Groom Family Summary */}
          <div className="family-pair-grid">
            <article className="family-summary-card">
              <span className="family-side">{invitation.brideParents.label}</span>
              <h3 className="family-hosts">{invitation.brideParents.names}</h3>
              <p className="family-child-line">
                Parents of <strong>{couple.brideEnglish}</strong>
              </p>
            </article>

            <article className="family-summary-card">
              <span className="family-side">{invitation.groomParents.label}</span>
              <h3 className="family-hosts">{invitation.groomParents.names}</h3>
              <p className="family-child-line">
                Family of <strong>{couple.groomEnglish}</strong>
              </p>
            </article>
          </div>

          {/* Dedicated RSVP Contacts */}
          <div className="contacts-grid">
            {rsvpContacts.map((contact) => (
              <article key={contact.name} className="contact-card">
                <span className="contact-label">RSVP Contact</span>
                <h3 className="contact-name">{contact.name}</h3>
                <p className="contact-phone">{contact.phoneDisplay}</p>

                <div className="family-actions">
                  <a href={contact.phoneHref} className="btn-secondary">
                    <Phone size={14} strokeWidth={1.6} />
                    <span>Call</span>
                  </a>
                  <a
                    href={`https://wa.me/${contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <MessageCircle size={14} strokeWidth={1.6} />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="family-signature-box">
            <p className="family-signature-label">Warm Regards</p>
            <p className="family-signature-name">{familySignature}</p>
          </div>
        </div>
      </section>

      <footer className="wedding-footer">
        <div className="container footer-inner">
          <IslamicMedallion className="footer-medallion" />
          <p className="arabic-text footer-dua-arabic" lang="ar" dir="rtl">
            {islamic.closingDuaArabic}
          </p>
          <p className="footer-dua-translation">{islamic.closingDuaTranslation}</p>

          <FiligreeDivider />

          <p className="footer-couple">
            {couple.brideEnglish} &amp; {couple.groomEnglish}
          </p>
          <p className="urdu-text footer-couple-ur" lang="ur" dir="rtl">
            {couple.brideUrdu} و {couple.groomUrdu}
          </p>
          <p className="footer-meta">
            {couple.weddingDateDisplay} • {couple.city} • {familySignature}
          </p>
        </div>
      </footer>
    </>
  );
}
