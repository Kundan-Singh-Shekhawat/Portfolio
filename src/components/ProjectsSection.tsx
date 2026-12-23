import { useEffect, useState } from 'react'
import { TaskTerminal } from './TaskTerminal'
import { ARCHIVE_EXTRA, FEATURED_PROJECTS, medmax, projects } from '../data/profile'
import { CaseStudyShell, Stack } from './CaseStudyShell'
import { PlateBotDetector } from './PlateBotDetector'
import { PlateMaliciousLink } from './PlateMaliciousLink'
import { PlateMeetingRoom } from './PlateMeetingRoom'

const choices = [...projects, { id: 'taskr', short: 'taskr' }]

export function ProjectsSection() {
  const [detector, booking, bot] = FEATURED_PROJECTS
  const [selected, setSelected] = useState(detector.id)
  useEffect(() => {
    function followProject() {
      const id = location.hash.slice(1)
      if (choices.some(choice => choice.id === id)) {
        setSelected(id)
        document.getElementById('projects')?.scrollIntoView()
      }
    }
    followProject()
    window.addEventListener('hashchange', followProject)
    return () => window.removeEventListener('hashchange', followProject)
  }, [])
  return <section id="projects" aria-labelledby="projects-heading" className="portfolio-section">
    <div className="section-wrap">
      <h2 id="projects-heading">Selected projects.</h2>
      <nav className="project-picker" aria-label="Choose a project">
        {choices.map(choice => <button key={choice.id} aria-controls={choice.id}
          aria-pressed={choice.id === selected} onClick={() => {
            setSelected(choice.id)
            history.replaceState(null, '', '#' + choice.id)
          }}>{choice.short}</button>)}
      </nav>
      <CaseStudyShell hidden={selected !== detector.id} project={detector} plate={<PlateMaliciousLink />} />
        <article className="project-card" id={medmax.id} hidden={selected !== medmax.id}>
          <div className="project-copy">
            <h3>{medmax.name}</h3>
            <p>{medmax.description}</p>
            <Stack items={medmax.stack} />
            <p>{medmax.note}</p>
            {medmax.repo && <a href={medmax.repo}>GitHub ↗</a>}
          </div>
          <figure className="monitor">
            <figcaption>MedMax · Chat illustration</figcaption>
            <span>Hi, MedMax.</span><span>How can I help?</span>
          </figure>
        </article>
        <CaseStudyShell hidden={selected !== booking.id} project={booking} plate={<PlateMeetingRoom />} />
        <CaseStudyShell hidden={selected !== bot.id} project={bot} plate={<PlateBotDetector />} />
        <article className="project-card" id="taskr" hidden={selected !== "taskr"}>
          <div className="project-copy">
            <h3>taskr</h3>
            <p>{ARCHIVE_EXTRA.summary}</p>
            <Stack items={ARCHIVE_EXTRA.stack} />
            <a className="text-link" href={ARCHIVE_EXTRA.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
          <div className="demo-panel"><TaskTerminal /></div>
        </article>
    </div>
  </section>
}
