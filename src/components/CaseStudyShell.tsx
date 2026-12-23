import { useRef, type ReactNode } from 'react';
import { FiX, FiArrowUpRight } from 'react-icons/fi';
import type { FeaturedProjectData } from '../data/portfolio';

export function Stack({ items }: { items: readonly string[] }) {
  return <ul className="tech-row" aria-label="Technologies">
    {items.map(name => <li key={name}>{name}</li>)}
  </ul>;
}

export function CaseStudyShell({ project, plate, hidden }: {
  project: FeaturedProjectData; plate: ReactNode; hidden: boolean;
}) {
  const drawer = useRef<HTMLDialogElement>(null);
  return (
    <article hidden={hidden} id={project.id} className="project-card">
      <div className="project-copy">
        <h3>{project.title}</h3>
        <p>{project.architecturalSummary}</p>
        {project.metrics && <p className="metrics">{project.metrics}</p>}
        <Stack items={project.stack.filter(item => item !== 'REST APIs')} />
        <div className="flex flex-wrap items-center gap-5">
          <button className="text-link" aria-label={`Explore project: ${project.title}`} aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>
            Explore project <FiArrowUpRight />
          </button>
          <a href={project.githubUrl} className="text-link" target="_blank" rel="noreferrer">GitHub ↗</a>
          {project.liveUrl && <a className="text-link" href={project.liveUrl}>Live demo</a>}
        </div>
      </div>
      <div className="demo-panel">
        {plate}
      </div>
      <dialog ref={drawer} aria-labelledby={project.id+'-title'} onClick={event => {
        if (event.target === event.currentTarget) drawer.current?.close();
      }}>
        <div className="drawer-body">
          <button className="text-link" aria-label="Close project" onClick={() => drawer.current?.close()}><FiX /></button>
          <h3 id={project.id+'-title'}>{project.title}</h3>
          <h4>Try the demo</h4><p>{project.leadSummary}</p>
          <h4>Problem</h4><p>{project.problem}</p>
          <h4>Solution</h4><p>{project.solution}</p>
          <h4>Engineering details</h4>
          <ul className="list-disc pl-5 space-y-3">{project.keyDetails.map(item => <li key={item}>{item}</li>)}</ul>
          <Stack items={project.stack.filter(item => item !== 'REST APIs')} />
        </div>
      </dialog>
    </article>
  );
}
