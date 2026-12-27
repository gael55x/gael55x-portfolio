import Section from '@/components/Section';
import { writing } from '@/data/writing';

export default function Writing() {
  return (
    <Section id="writing" title="Engineering lessons, written down">
      <div className="essays">
        {writing.articles.map((article) => (
          <article key={article.url}>
            <h3>
              <a href={article.url}>{article.title}</a>
            </h3>
            <p>{article.description}</p>
            <p className="quiet">{article.published}</p>
          </article>
        ))}
      </div>
      <a href={writing.profileUrl} className="text-link">
        All essays on Medium
      </a>
    </Section>
  );
}
