import { openSource } from '@/data/projects';
import { selectedWork } from '@/data/selectedWork';

const work = selectedWork.flatMap(({ projects, ...employer }) =>
  projects
    .filter((project) => project.line)
    .map((project) => ({
      id: project.id,
      name: project.name,
      line: project.line,
      context: `${employer.role} at ${employer.company}. ${employer.dates}.`,
      paragraphs: [project.result, ...project.story],
      stack: project.stack,
      links: project.link ? [project.link] : [],
    })),
);
const tools = openSource.map((tool) => ({
  id: tool.id,
  name: tool.name,
  line: tool.line,
  paragraphs: tool.description,
  benchmark: tool.benchmark,
  links: [
    { href: tool.github, label: 'Source on GitHub' },
    { href: tool.website, label: 'Website' },
    { href: tool.launchVideo, label: 'Launch video' },
    { href: tool.evidence, label: 'Benchmark' },
    { href: tool.npm, label: 'npm' },
  ].filter((link) => link.href),
}));
const byId = (id) => work.find((item) => item.id === id);

export const featured = byId('badge-guru');
export const products = ['willed', '8balldesigner', 'referrin', 'superfast3d'].map(byId);
export const [film, ...libraries] = tools;
export const cases = [featured, ...products, ...tools];
