import Section from '@/components/Section';
import ToolVideo from '@/components/ToolVideo';
import { openSource, projects } from '@/data/projects';

export default function OpenSourceShowcase() {
  return (
    <Section
      id="open-source"
      title="Open source"
      photo={{
        src: '/assets/japan/storefront.jpg',
        alt: 'Gaille outside a Lawson store at dusk, with Mount Fuji rising over its roof',
      }}
    >
      {openSource.map((repo) => (
        <article className="tool" key={repo.id} aria-labelledby={`${repo.id}-title`}>
          {repo.video && (
            <ToolVideo
              name={repo.name}
              src={repo.video}
              poster={repo.poster}
              href={repo.launchVideo}
            />
          )}
          <div>
            <h3 id={`${repo.id}-title`}>{repo.name}</h3>
            {repo.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {repo.benchmark && (
              <details>
                <summary>How I measured it</summary>
                <p>{repo.benchmark}</p>
              </details>
            )}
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
      <details id="projects" className="archive">
        <summary>Six smaller projects</summary>
        <ul>
          {projects.map((project) => {
            const Title = project.href ? 'a' : 'span';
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
    </Section>
  );
}
