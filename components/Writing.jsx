import Image from 'next/image';
import Section from '@/components/Section';
import { writing } from '@/data/writing';

export default function Writing() {
  return (
    <Section id="writing" title="Writing">
      <div className="writing">
        <div className="photo">
          <Image
            src="/assets/japan/field.jpg"
            alt="Gaille sitting on a wide lawn, looking the other way"
            width={900}
            height={1600}
            quality={85}
            sizes="(max-width: 800px) 75vw, 560px"
          />
        </div>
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
          <a href={writing.profileUrl} className="text-link">
            More on Medium
          </a>
        </div>
      </div>
    </Section>
  );
}
