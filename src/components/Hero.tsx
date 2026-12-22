import { FiArrowDown, FiMail, FiDownload } from 'react-icons/fi';
import { HeroVideo } from './HeroVideo';
import { SelectedWork } from './SelectedWork';
import { SITE } from '../data/portfolio';

export function Hero({ character, cinematic }: { character: boolean; cinematic: boolean }) {
  return <section id="top" className="hero" aria-label="Introduction">
    <div className="hero-main">
      <div className="hero-copy">
        <h1>Kundan Singh{cinematic ? <br /> : ' '}Shekhawat</h1>
        <p className="hero-role">Python Backend, <span>Full-Stack</span> &amp; Applied ML Engineer</p>
        <p className="intro">I build APIs, React apps, and machine learning services.</p>
        <p className="availability">Open to internships and full-time roles · 2027</p>
        <div className="hero-actions">
          <a href="#projects" className="glass-pill-primary">View projects <FiArrowDown aria-hidden="true" /></a>
          <a href={SITE.resumeUrl} download className="glass-pill-secondary"><FiDownload aria-hidden="true" /> Resume PDF</a>
          <a href="#contact" className="glass-pill-secondary"><FiMail aria-hidden="true" /> Get in touch</a>
        </div>
      </div>
      <div className="portrait-frame">
        {cinematic && <svg className="display-word" viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true">
          <text x="-10" y="205" textLength="1010" lengthAdjust="spacingAndGlyphs">DEVELOPER</text>
        </svg>}
        {!cinematic && !character && <span className="portrait-wordmark" aria-hidden="true">DEVELOPER</span>}
        {!character && <img className="hero-photo" src="/images/kundan.webp" alt={SITE.name} fetchPriority="high" />}
        {character && <HeroVideo />}
      </div>
    </div>
    <SelectedWork />
  </section>;
}
