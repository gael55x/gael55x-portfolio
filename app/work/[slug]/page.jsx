import { notFound } from 'next/navigation';
import Art from '@/components/Art';
import BadgeStudy from '@/components/BadgeStudy';
import Tile from '@/components/Tile';
import ToolVideo from '@/components/ToolVideo';
import { cases, featured, film } from '@/data/cases';
import { openSource } from '@/data/projects';

const launch = openSource.find((tool) => tool.id === film.id);

export const dynamicParams = false;
export const generateStaticParams = () => cases.map(({ id }) => ({ slug: id }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = cases.find(({ id }) => id === slug);
  return (
    item && {
      title: item.name,
      description: item.line,
      alternates: { canonical: `/work/${slug}` },
      openGraph: {
        title: item.name,
        description: item.line,
        url: `/work/${slug}`,
        images: '/opengraph-image.png',
      },
    }
  );
}

function Picture({ id, name }) {
  if (id === featured.id) return <BadgeStudy />;
  if (id === film.id)
    return (
      <ToolVideo
        name={launch.name}
        src={launch.video}
        poster={launch.poster}
        href={launch.launchVideo}
      />
    );
  return <Art id={id} name={name} sizes="(max-width: 1440px) 100vw, 1280px" />;
}

export default async function Case({ params }) {
  const { slug } = await params;
  const at = cases.findIndex(({ id }) => id === slug);
  if (at < 0) notFound();
  const item = cases[at];
  const others = cases.filter(({ id }) => id !== slug && id !== featured.id && id !== film.id);
  const next = [others[at % others.length], others[(at + 1) % others.length]];

  return (
    <main id="main" className="case">
      <header>
        <h1>{item.name}</h1>
        <p>{item.line}</p>
      </header>
      <Picture id={slug} name={item.name} />
      <div className="case-words">
        {item.context && <p className="quiet">{item.context}</p>}
        <div>
          {item.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {item.stack && <p>Built with {item.stack.join(', ')}.</p>}
          {item.benchmark && <p className="quiet">{item.benchmark}</p>}
          <div className="case-links">
            {item.links.map((link) => (
              <a className="text-link" href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <section aria-labelledby="more-title">
        <h2 id="more-title">More work</h2>
        <div className="tiles">
          {next.map((other) => (
            <Tile item={other} key={other.id} />
          ))}
        </div>
      </section>
    </main>
  );
}
