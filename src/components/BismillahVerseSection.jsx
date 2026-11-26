import { weddingData } from '../data/weddingData';
import { useReveal } from '../hooks/useReveal';
import { FiligreeDivider, FloralCorner, IslamicMedallion } from './FloralOrnaments';

export function BismillahVerseSection() {
  const [ref, isVisible] = useReveal();
  const { islamic } = weddingData;

  return (
    <section
      id="blessing"
      ref={ref}
      className={`section-band section-band--ivory-deep reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="verse-heading"
    >
      <div className="container">
        <div className="verse-card">
          <FloralCorner className="card-floral card-floral--tl" />
          <FloralCorner className="card-floral card-floral--br" flip />

          <IslamicMedallion className="verse-medallion" />

          <p className="arabic-text verse-bismillah" lang="ar" dir="rtl">
            {islamic.bismillahArabic}
          </p>

          <h2 id="verse-heading" className="section-eyebrow verse-eyebrow">
            A Sacred Bond
          </h2>

          <FiligreeDivider />

          <blockquote className="verse-blockquote">
            <p className="arabic-text verse-arabic" lang="ar" dir="rtl">
              {islamic.verseArabic}
            </p>
            <p className="verse-translation">{islamic.verseTranslation}</p>
            <footer className="verse-reference">{islamic.verseReference}</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

