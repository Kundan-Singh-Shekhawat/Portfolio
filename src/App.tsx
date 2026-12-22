import { useEffect } from 'react';
import { installPortfolioMotion } from './motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';

import './cinematic.css';

const hero = new URLSearchParams(location.search).get('hero');
const cinematic = hero !== 'character' && hero !== 'classic';

export default function App() {
  useEffect(() => {
    return installPortfolioMotion();
  }, []);

  return (
    <div className={cinematic ? "min-h-screen cinematic" : "min-h-screen"}>
      <Navbar />
      <main>
        <Hero character={hero === 'character'} cinematic={cinematic} />
        <ProjectsSection />
        <AboutSection />
        <ExperienceSection />
        <ContactSection />
      </main>
    </div>
  );
}
