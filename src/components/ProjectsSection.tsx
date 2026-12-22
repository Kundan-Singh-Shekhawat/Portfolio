import { TaskTerminal } from './TaskTerminal';
import { ARCHIVE_EXTRA, FEATURED_PROJECTS } from '../data/portfolio';
import { CaseStudyShell, Stack } from './CaseStudyShell';
import { PlateBotDetector } from './PlateBotDetector';
import { PlateMaliciousLink } from './PlateMaliciousLink';
import { PlateMeetingRoom } from './PlateMeetingRoom';

function renderPlate(projectId: string) {
  switch (projectId) {
    case 'malicious-link-detector':
      return <PlateMaliciousLink />;
    case 'meeting-room-booking':
      return <PlateMeetingRoom />;
    case 'web-interaction-bot-detector':
      return <PlateBotDetector />;
    default:
      return null;
  }
}

/**
 * Below-the-fold crimson studio section hosting the three interactive technical-plate case studies
 * plus a compact row for the fourth repository project (`taskr`).
 */
export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-label="Featured project case studies"
      className="portfolio-section"
    >
      <div className="section-wrap">
        <h2>Selected projects</h2>
        {FEATURED_PROJECTS.map((project, index) => (
          <CaseStudyShell
            key={project.id}
            project={project}
            plate={renderPlate(project.id)}
            index={index}
          />
        ))}

        <article className="glass-card project-card" id="taskr">
          <div className="project-copy">
            <p className="category"><span>04</span>Command line</p>
            <h3>taskr</h3>
            <p>{ARCHIVE_EXTRA.summary}</p>
            <Stack items={ARCHIVE_EXTRA.stack} />
            <a className="glass-pill-secondary" href={ARCHIVE_EXTRA.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
          <div className="demo-panel"><TaskTerminal /></div>
        </article>
      </div>
    </section>
  );
}
