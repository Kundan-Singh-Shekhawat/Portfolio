import { useEffect } from 'react'
import { navigation, profile } from './data/profile'
import { ProjectsSection } from './components/ProjectsSection'
import { installPortfolioMotion } from './motion'
import { AboutSection, SkillsSection } from './components/AboutSection'
import './sections.css'
import { PowerFooter } from './components/PowerFooter'
import { useReducedMotion } from './hooks/useReducedMotion'

export default function App() {
  useEffect(installPortfolioMotion, [])
  const reduced = useReducedMotion()
  useEffect(() => { document.title = profile.name + ' | Portfolio' }, [])
  return <>
    <header id="home" className="hero-stage relative isolate flex min-h-screen flex-col">
      <img src="/media/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
      {!reduced && <video aria-hidden="true" autoPlay loop muted playsInline poster="/media/hero.jpg"
        className="absolute inset-0 z-0 h-full w-full object-cover" src="/media/hero.mp4" />}
      <nav aria-label="Primary" className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-8 py-6">
        <a href="#home" className="display text-3xl tracking-tight">{profile.brand}</a>
        <div className="hidden gap-7 md:flex">{navigation.map(label =>
          <a key={label} href={'#'+label.toLowerCase()} className={'text-sm transition-colors hover:text-foreground '+(label === 'Home' ? 'text-foreground' : 'text-muted-foreground')}>{label}</a>)}</div>
        {profile.resume && <a className="liquid-glass rounded-full px-6 py-2.5 text-sm hover:scale-[1.03]" href={profile.resume}>Resume</a>}
      </nav>
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-[90px] text-center">
        <h1 className="display animate-fade-rise max-w-7xl text-5xl leading-[0.95] font-normal tracking-[-2.46px] text-balance sm:text-7xl md:text-8xl">
          Where <em className="not-italic text-muted-foreground">ideas</em> become <em className="not-italic text-muted-foreground">working software.</em>
        </h1>
        <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{profile.intro}</p>
        <a href="#projects" className="hero-cta animate-fade-rise-delay-2 mt-12 cursor-pointer rounded-full px-14 py-5 text-base hover:scale-[1.03]">View Projects</a>
      </div>
    </header>
    <main className="night">
      <div className="sky" aria-hidden="true">
        <img src="/media/night-sky.webp" alt="" loading="lazy" />
      </div>
      <ProjectsSection />
      <AboutSection />
      <SkillsSection />
    </main>
    <PowerFooter />
  </>
}
