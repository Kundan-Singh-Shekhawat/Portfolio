import { profile } from '../data/profile'

export function AboutSection() {
  return <section id="about" className="portfolio-section" aria-labelledby="about-heading">
    <div className="section-wrap">
      <h2 id="about-heading">About me.</h2>
      <div className="bio-layout">
        <figure><img className="bio-portrait" src="/images/kundan.webp" alt={profile.name} width="1061" height="1482" loading="lazy" />
        </figure>
        <div className="biography">
          <h3>I'm {profile.name}.</h3>
          <p>{profile.about}</p>
          <p>{profile.focus}</p>
          <p>{profile.availability}</p>
          <p className="bio-location">{profile.location} · {profile.education}</p>
          <div className="flex flex-wrap items-center gap-5">
            {profile.resume && <a className="resume" href={profile.resume} download>Download Resume ↓</a>}
            {profile.contact.filter(link => link.href && link.label !== 'Email').map(link =>
              <a className="text-link" key={link.label} href={link.href}>{link.label} ↗</a>)}
          </div>
        </div>
      </div>
    </div>
  </section>
}

export function SkillsSection() {
  return <section id="skills" className="portfolio-section" aria-labelledby="skills-heading">
    <div className="section-wrap">
      <h2 id="skills-heading">Skills &amp; tools.</h2>
      <div className="skills-index">
        <dl>{profile.skills.map(group => <div key={group.label}>
          <dt>{group.label}</dt><dd>{group.items.join(' · ')}</dd>
        </div>)}</dl>
      </div>
    </div>
  </section>
}
