import { ChevronDown, Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { FiligreeDivider, FloralCorner, MihrabArchBorder } from './FloralOrnaments';

export function HeroSection({ onExplore }) {
  const { couple, islamic } = weddingData;

  return (
    <section id="home" className="hero-section" aria-label="Wedding Invitation Opening">
      {/* Pure ivory cinematic opening veil that gently reveals the invitation */}
      <div className="hero-ivory-veil" aria-hidden="true" />

      {/* Ambient drifting gold petals */}
      <div className="hero-ambient-petals" aria-hidden="true">
        <span className="ambient-petal ambient-petal--1" />
        <span className="ambient-petal ambient-petal--2" />
        <span className="ambient-petal ambient-petal--3" />
        <span className="ambient-petal ambient-petal--4" />
      </div>

      {/* Subtle botanical corner accents */}
      <FloralCorner className="hero-floral hero-floral--tl" />
      <FloralCorner className="hero-floral hero-floral--tr" flip />
      <FloralCorner className="hero-floral hero-floral--bl" />
      <FloralCorner className="hero-floral hero-floral--br" flip />

      <div className="hero-arch-wrapper">
        <MihrabArchBorder className="hero-arch-svg" />

        <div className="hero-content">
          {/* Bismillah Header */}
          <div className="hero-bismillah cinema-step cinema-step--1">
            <p className="arabic-text hero-bismillah-arabic" lang="ar" dir="rtl">
              {islamic.bismillahArabic}
            </p>
            <p className="hero-bismillah-sub">{islamic.bismillahTranslation}</p>
          </div>

          <div className="hero-monogram-badge cinema-step cinema-step--2" aria-hidden="true">
            <Sparkles size={13} strokeWidth={1.5} />
            <span>{couple.monogram}</span>
            <Sparkles size={13} strokeWidth={1.5} />
          </div>

          <p className="section-eyebrow cinema-step cinema-step--2">The Wedding Celebration Of</p>

          {/* Signature-style Couple Names in Great Vibes */}
          <h1 className="hero-names-en cinema-step cinema-step--3">
            <span className="hero-name">{couple.brideEnglish}</span>
            <span className="hero-ampersand" aria-hidden="true">
              &amp;
            </span>
            <span className="hero-name">{couple.groomEnglish}</span>
          </h1>

          {/* Couple Names in Urdu */}
          <div className="hero-names-ur-wrap cinema-step cinema-step--4" lang="ur" dir="rtl">
            <p className="hero-names-ur">
              <span>{couple.brideUrdu}</span>
              <span className="hero-urdu-conjunction">و</span>
              <span>{couple.groomUrdu}</span>
            </p>
          </div>

          <FiligreeDivider className="hero-divider cinema-step cinema-step--4" />

          {/* Date & Location Pill */}
          <div className="hero-meta cinema-step cinema-step--5">
            <p className="hero-date-gregorian">{couple.weddingDateDisplay}</p>
            <p className="hero-date-hijri">
              {couple.hijriDateDisplay} <span aria-hidden="true">•</span> {couple.city}
            </p>
          </div>

          <button
            type="button"
            className="btn-primary hero-cta cinema-step cinema-step--6"
            onClick={onExplore}
          >
            <span>Open Invitation</span>
            <ChevronDown size={16} strokeWidth={1.6} className="cta-chevron" />
          </button>
        </div>
      </div>
    </section>
  );
}
