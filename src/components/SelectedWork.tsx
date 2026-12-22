import { FiArrowUpRight } from 'react-icons/fi';
import { ARCHIVE_EXTRA, FEATURED_PROJECTS } from '../data/portfolio';

// Decorative miniatures of the three demos, without their full-size chart labels.
function ProjectPreview({ id }: { id: string }) {
  return (
    <svg className="work-preview" viewBox="0 0 96 64" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {id === 'taskr' && <path className="accent terminal-preview" d="M14 16 32 32 14 48 M40 48H78" strokeWidth="4" />}
      {id === 'malicious-link-detector' && <>
        <path d="M10 51a38 38 0 0 1 76 0M21 51a27 27 0 0 1 54 0M32 51a16 16 0 0 1 32 0" />
        <path d="M8 51h80M48 51V9" opacity=".5" />
        <path className="accent" d="M48 51 70 17" strokeWidth="3" />
        <circle className="accent" cx="48" cy="51" r="3" fill="currentColor" />
      </>}
      {id === 'meeting-room-booking' && <>
        <path d="M21 10v44M39 10v44M57 10v44M75 10v44M8 25h80M8 39h80" opacity=".4" />
        <rect x="11" y="12" width="26" height="9" rx="3" />
        <rect x="48" y="12" width="20" height="9" rx="3" />
        <rect className="accent" x="29" y="28" width="34" height="9" rx="3" fill="currentColor" />
        <rect x="15" y="43" width="20" height="9" rx="3" />
        <rect x="60" y="43" width="25" height="9" rx="3" />
      </>}
      {id === 'web-interaction-bot-detector' && <>
        <path d="M8 15h44M8 32h44M8 49h44" opacity=".4" strokeDasharray="2 4" />
        <path d="M7 33h7l5-14 7 27 8-34 6 27 6-10 4 4h4" />
        <circle cx="74" cy="32" r="13" opacity=".45" />
        <path className="accent" d="M74 19a13 13 0 1 1-12 18" strokeWidth="3" />
      </>}
    </svg>
  );
}

export function SelectedWork() {
  return (
    <nav className="selected-work" aria-labelledby="work-heading">
      <h2 id="work-heading">Selected work</h2>
      <div className="work-links">
        {[...FEATURED_PROJECTS, { ...ARCHIVE_EXTRA, id: 'taskr' }].map(project => (
          <a key={project.id} href={`#${project.id}`}>
            <ProjectPreview id={project.id} />
            <span className="work-info">
              <strong>{project.title}</strong>
              <span>{project.stack.slice(0, 3).join(' · ')}</span>
            </span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
    </nav>
  );
}
