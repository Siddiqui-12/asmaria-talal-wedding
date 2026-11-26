import { BismillahVerseSection } from './components/BismillahVerseSection';
import { EventsSection } from './components/EventsSection';
import { FamilyContactSection } from './components/FamilyContactSection';
import { FloatingNav } from './components/FloatingNav';
import { HeroSection } from './components/HeroSection';
import { InvitationSection } from './components/InvitationSection';
import { RsvpSection } from './components/RsvpSection';
import './App.css';

function App() {
  function handleExplore() {
    const target = document.getElementById('blessing');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div className="invitation-shell">
      <FloatingNav />
      <main>
        <HeroSection onExplore={handleExplore} />
        <BismillahVerseSection />
        <InvitationSection />
        <EventsSection />
        <RsvpSection />
      </main>
      <FamilyContactSection />
    </div>
  );
}

export default App;
