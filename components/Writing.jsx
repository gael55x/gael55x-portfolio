import Image from 'next/image';
import { writing } from '@/data/writing';

export default function Writing() {
  return (
    <section id="writing" className="section" aria-labelledby="writing-title">
      <h2 id="writing-title">When something breaks, I write about it.</h2>
      <div className="beside beside-right">
        <div>
          <ul className="rows">
            {writing.articles.map((article) => (
              <li className="essay" key={article.url}>
                <h3>
                  <a href={article.url}>{article.title}</a>
                </h3>
                <p>{article.description}</p>
                <p className="quiet">{article.published}</p>
              </li>
            ))}
          </ul>
          <a href={writing.profileUrl} className="text-link">
            More on Medium
          </a>
        </div>
        <div className="photo">
          <Image
            src="/assets/japan/field.jpg"
            alt="Gaille sitting on a wide lawn, looking the other way"
            width={900}
            height={1600}
            sizes="(max-width: 800px) 100vw, 460px"
          />
        </div>
      </div>
    </section>
  );
}
