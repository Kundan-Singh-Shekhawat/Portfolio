import React from 'react'
import { ARCHIVE_EXTRA, FEATURED_PROJECTS, medmax, profile } from './data/profile'

// Vite renders this inside #root so the content survives a failed script load.
export function StaticPortfolio(): React.ReactElement {
  return <main className="static-profile">
    <h1>{profile.name}</h1>
    <p>{profile.intro}</p>
    <h2>Selected projects.</h2>
    {FEATURED_PROJECTS.map(project => <article key={project.id} id={project.id}>
      <h3><a href={project.githubUrl}>{project.title}</a></h3>
      <p>{project.architecturalSummary}</p><p>{project.metrics}</p>
    </article>)}
    <h3>{medmax.name}</h3><p>{medmax.description} {medmax.note}</p>
    <h3><a href={ARCHIVE_EXTRA.githubUrl}>taskr</a></h3>
    <p>{ARCHIVE_EXTRA.summary}</p>
    <h2>About me.</h2>
    <p>{profile.about} {profile.focus} {profile.availability}</p>
    <h2>Skills &amp; tools.</h2>
    {profile.skills.map(group => <p key={group.label}>{group.label} · {group.items.join(', ')}</p>)}
    <h2>Contact</h2>
    <a href={profile.resume}>Resume</a>
    {profile.contact.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}
  </main>
}
