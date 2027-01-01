import { coverOf, projects } from '../data/content.js';
import SectionHead from './SectionHead.jsx';
import Case from './Case.jsx';

const featured = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

function ProjectCard({ project, onOpenCase }) {
  const cover = coverOf(project);
  return (
    <li>
      <button type="button" className="pcard" data-glow onClick={() => onOpenCase(project.id)}>
        <span className="pcard__cover frame">
          {cover ? <img src={cover} alt="" loading="lazy" /> : null}
          {project.trailer ? <span className="pcard__play" aria-hidden="true" /> : null}
        </span>
        <span className="pcard__meta">
          {project.kind} · {project.year}
        </span>
        <span className="pcard__title">{project.title}</span>
        <span className="pcard__summary">{project.summary}</span>
        <span className="pcard__foot">
          <span className="pcard__tags">{project.stack.slice(0, 3).join(' · ')}</span>
          <span className="pcard__open">Read more →</span>
        </span>
      </button>
    </li>
  );
}

export default function Work({ onOpen, onOpenCase }) {
  return (
    <section className="section container" id="work">
      <SectionHead index="01" label="Selected work" title="Six things I’ve built.">
        Two to read in full, because they’re the closest to the job. The rest are a click away.
      </SectionHead>

      {featured.map((project, i) => (
        <Case key={project.id} project={project} number={`0${i + 1}`} onOpen={onOpen} reveal />
      ))}

      <div className="more" id="more-work">
        <p className="eyebrow" data-reveal>
          More projects
        </p>
        <ul className="more__grid" data-reveal>
          {others.map((project) => (
            <ProjectCard key={project.id} project={project} onOpenCase={onOpenCase} />
          ))}
        </ul>
      </div>
    </section>
  );
}
