import Section from '@/components/Section';
import { writing } from '@/data/writing';

export default function Writing() {
  return (
    <Section
      id="writing"
      title="Writing"
      photo={{
        src: '/assets/japan/field.jpg',
        alt: 'Gaille sitting on a wide lawn, looking the other way',
      }}
    >
      {writing.articles.map((article) => (
        <article className="essay" key={article.url}>
          <h3>
            <a href={article.url}>{article.title}</a>
          </h3>
          <p>{article.description}</p>
          <p className="quiet">{article.published}</p>
        </article>
      ))}
      <a href={writing.profileUrl} className="text-link">
        More on Medium
      </a>
    </Section>
  );
}
