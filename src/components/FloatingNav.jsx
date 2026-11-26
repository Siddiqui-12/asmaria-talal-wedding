import { useEffect, useState } from 'react';
import { BookOpen, CalendarDays, Heart, Home, Users } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'blessing', label: 'Blessing', icon: BookOpen },
  { id: 'events', label: 'Events', icon: CalendarDays },
  { id: 'rsvp', label: 'RSVP', icon: Heart },
  { id: 'family', label: 'Family', icon: Users },
];

export function FloatingNav() {
  const [activeId, setActiveId] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;
      setScrollProgress(progress);

      const offset = window.scrollY + window.innerHeight * 0.35;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= offset) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <nav className="floating-nav" aria-label="Invitation sections">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeId === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              className={`floating-nav-item ${isActive ? 'floating-nav-item--active' : ''}`}
              aria-current={isActive ? 'location' : undefined}
            >
              <Icon size={16} strokeWidth={1.7} />
              <span>{label}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}

