import { FiDatabase, FiActivity, FiCode, FiTool } from 'react-icons/fi';
import { SITE, SKILL_GROUPS } from '../data/portfolio';

/**
 * Profile, biography, key facts, and technical skills matrix in the unified crimson theme.
 */
const skillIcons = [FiDatabase, FiActivity, FiCode, FiTool];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="portfolio-section"
    >
      <div className="section-wrap">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
          <div className="space-y-4">
            <h2
              id="about-heading"
              className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.025em] leading-[1.04] text-white"
            >
              About me
            </h2>
          </div>

          <p data-about-copy className="text-sm sm:text-base text-secondary leading-relaxed max-w-md lg:text-right">
            Focused on clean API design, modular code structure, automated testing, and shipping working software end to end.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 pt-10 items-start">
          <div className="space-y-6">
            <h3 data-about-copy className="font-heading text-2xl sm:text-3xl font-medium tracking-[-0.02em] leading-[1.2] text-white">
              I work where machine learning meets web development.
            </h3>
            <p data-about-copy className="text-sm sm:text-base text-secondary leading-relaxed max-w-2xl">
              I’m a computer science student specializing in AI and machine learning. I use FastAPI to serve trained models, React to build interfaces, and Docker to deploy on AWS EC2.
            </p>



            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SITE.resumeUrl}
                download="Kundan-Singh-Shekhawat-Resume.pdf"
                className="glass-pill-primary gap-2"
              >
                <span>Download Resume</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href={SITE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill-secondary gap-2"
              >
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={SITE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill-secondary gap-2"
              >
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
            <dl className="glass-card px-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-b border-white/15 py-6">
              <div className="space-y-1">
                <dt className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-muted">
                  Location
                </dt>
                <dd className="text-sm font-medium text-white">{SITE.location}</dd>
              </div>
              <div className="space-y-1">
                <dt className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-muted">
                  Availability
                </dt>
                <dd className="text-sm font-medium text-white">{SITE.availability}</dd>
              </div>
              <div className="space-y-1">
                <dt className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-muted">
                  Primary Focus
                </dt>
                <dd className="text-sm font-medium text-white">{SITE.primaryFocus}</dd>
              </div>
              <div className="space-y-1">
                <dt className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-muted">
                  Education
                </dt>
                <dd className="text-sm font-medium text-white">{SITE.educationShort}</dd>
              </div>
            </dl>
        </div>

        <div className="skill-panel" aria-label="Technical skills by group">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = skillIcons[index];
            return <section key={group.title} className="glass-card skill-group">
              <h3><Icon aria-hidden="true" />{group.title}</h3>
              <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
            </section>;
          })}
        </div>
      </div>
    </section>
  );
}
