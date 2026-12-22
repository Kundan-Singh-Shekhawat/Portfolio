import { useEffect, useRef, useState } from 'react';
import { SITE } from '../data/portfolio';

const links = [
  ['projects', 'Projects'], ['about', 'About'], ['experience', 'Experience'], ['contact', 'Contact'],
] as const;

export function Navbar() {
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = '';
      for (const [id] of links) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 110) current = id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 && window.scrollY > 0) current = 'contact';
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape' && toggle.current?.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.current.focus(); } };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('keydown', escape);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('keydown', escape);
    };
  }, []);
  return <header className="site-header" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
    <div className="nav-inner">
      <a href="#top" className="nav-name" onClick={() => setOpen(false)}>Kundan<span> Singh</span></a>
      <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="primary-nav" aria-label="Primary navigation" className={open ? 'nav-links is-open' : 'nav-links'}>
        {links.map(([id, label]) => <a key={id} href={'#'+id} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="nav-resume button-secondary" href={SITE.resumeUrl} download>Resume PDF ↓</a>
    </div>
  </header>;
}
