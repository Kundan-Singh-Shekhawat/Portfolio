import { useRef, type ReactNode } from 'react';
import { SiPython, SiFastapi, SiScikitlearn, SiPandas, SiDocker, SiFlask, SiSqlalchemy, SiSqlite, SiReact, SiPytest, SiNumpy, SiJson } from 'react-icons/si';
import { FaAws, FaGithub, FaTerminal } from 'react-icons/fa';
import { FiX, FiArrowUpRight, FiServer } from 'react-icons/fi';
import type { FeaturedProjectData } from '../data/portfolio';

const logos: Record<string, typeof SiPython> = {
  Python: SiPython, FastAPI: SiFastapi, 'scikit-learn': SiScikitlearn, Pandas: SiPandas,
  Docker: SiDocker, 'AWS EC2': FaAws, Flask: SiFlask, SQLAlchemy: SiSqlalchemy,
  SQLite: SiSqlite, React: SiReact, pytest: SiPytest, 'REST APIs': FiServer,
  NumPy: SiNumpy, JSON: SiJson, CLI: FaTerminal,
};

export function Stack({ items }: { items: readonly string[] }) {
  return <ul className="tech-row" aria-label="Technologies">
    {items.map(name => {
      const Logo = logos[name] ?? FiServer;
      return <li key={name} title={name}><Logo aria-hidden="true" /><span>{name}</span></li>;
    })}
  </ul>;
}

export function CaseStudyShell({ project, plate, index }: {
  project: FeaturedProjectData; plate: ReactNode; index: number;
}) {
  const drawer = useRef<HTMLDialogElement>(null);
  return (
    <article id={project.id} className="glass-card project-card">
      <div className="project-copy">
        <p className="category"><span>{project.number}</span>{['Machine learning', 'Full-stack REST API', 'Behavioral analytics'][index]}</p>
        <h3>{project.title}</h3>
        <p>{project.architecturalSummary}</p>
        <Stack items={project.stack.filter(item => item !== 'REST APIs')} />
        <p className="demo-guide">{project.leadSummary}</p>
        <div className="flex flex-wrap gap-3">
          <button className="glass-pill-primary gap-2" aria-label={`Explore project: ${project.title}`} aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>
            Explore project <FiArrowUpRight />
          </button>
          <a href={project.githubUrl} className="glass-pill-secondary gap-2" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
          {project.liveUrl && <a className="glass-pill-secondary" href={project.liveUrl}>Live demo</a>}
        </div>
      </div>
      <div className="demo-panel">
        <h4>{project.subHeadline}</h4>
        {plate}
      </div>
      <dialog ref={drawer} aria-labelledby={project.id+'-title'} onClick={event => {
        if (event.target === event.currentTarget) drawer.current?.close();
      }}>
        <div className="drawer-body">
          <button className="glass-pill-secondary" aria-label="Close project" onClick={() => drawer.current?.close()}><FiX /></button>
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
