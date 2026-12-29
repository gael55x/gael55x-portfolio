import Tile from '@/components/Tile';
import ToolVideo from '@/components/ToolVideo';
import { film, libraries } from '@/data/cases';
import { openSource, projects } from '@/data/projects';

const launch = openSource.find((tool) => tool.id === film.id);

export default function OpenSourceShowcase() {
  return (
    <section id="open-source" className="section" aria-labelledby="open-source-title">
      <h2 id="open-source-title">Open-source tools for learning and for coding agents.</h2>
      <div className="tiles">
        <Tile item={film}>
          <ToolVideo
            name={launch.name}
            src={launch.video}
            poster={launch.poster}
            href={launch.launchVideo}
          />
        </Tile>
        {libraries.map((item) => (
          <Tile item={item} key={item.id} />
        ))}
      </div>
      <details id="projects" className="archive">
        <summary>Six smaller projects</summary>
        <ul className="rows">
          {projects.map((project) => {
            const Title = project.href ? 'a' : 'strong';
            return (
              <li key={project.name}>
                <Title className="archive-title" href={project.href}>
                  {project.name}
                </Title>
                <p>{project.description}</p>
              </li>
            );
          })}
        </ul>
      </details>
    </section>
  );
}
