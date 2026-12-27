import Section from '@/components/Section';
import { Stack } from '@/components/SelectedWork';
import ToolVideo from '@/components/ToolVideo';
import { openSource, projects } from '@/data/projects';

export default function OpenSourceShowcase() {
  return (
    <Section
      id="open-source"
      title={'Infrastructure I\u00a0build in public'}
      intro="Shipped tools with commits, releases, benchmarks, and packages you can inspect, not weekend demos."
    >
      <div className="tools">
        {openSource.map((repo) => (
          <article className="tool" key={repo.id} aria-labelledby={`${repo.id}-title`}>
            {repo.video ? (
              <ToolVideo
                name={repo.name}
                src={repo.video}
                poster={repo.poster}
                href={repo.launchVideo}
              />
            ) : (
              <p className="tool-stat">
                <strong>{repo.stat.value}</strong>
                <span>{repo.stat.label}</span>
              </p>
            )}
            <div className="tool-copy">
              <h3 id={`${repo.id}-title`}>{repo.name}</h3>
              <h4>{repo.title}</h4>
              <p>{repo.description}</p>
              {repo.benchmark && (
                <details>
                  <summary>Benchmark and tradeoffs</summary>
                  <p>{repo.benchmark}</p>
                </details>
              )}
              <Stack items={repo.stack} />
              <div className="tool-links">
                <a href={repo.github} aria-label={`${repo.name} source on GitHub`}>
                  Source
                </a>
                {repo.website && (
                  <a href={repo.website} aria-label={`${repo.name} website`}>
                    Website
                  </a>
                )}
                {repo.launchVideo && (
                  <a href={repo.launchVideo} aria-label={`${repo.name} launch video on Facebook`}>
                    Launch video
                  </a>
                )}
                {repo.evidence && (
                  <a href={repo.evidence} aria-label={`${repo.name} benchmark methodology`}>
                    Benchmark
                  </a>
                )}
                {repo.npm && (
                  <a href={repo.npm} aria-label={`${repo.name} package on npm`}>
                    npm
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <details id="projects" className="archive">
        <summary>Range beyond the day job</summary>
        <ul>
          {projects.map((project) => {
            const Title = project.href ? 'a' : 'span';
            return (
              <li key={project.name}>
                <Title className="archive-title" href={project.href}>
                  {project.name}
                </Title>
                <p>{project.description}</p>
                <p className="quiet">{project.type}</p>
              </li>
            );
          })}
        </ul>
      </details>
    </Section>
  );
}
