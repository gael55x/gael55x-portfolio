import Image from 'next/image';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <div className="not-found-photo">
        <Image
          src="/assets/japan/field.jpg"
          alt="Gaille sitting on a wide lawn, looking the other way"
          fill
          priority
          sizes="(max-width: 800px) 100vw, 50vw"
        />
      </div>
      <div className="not-found-copy">
        <h1>This page took a wrong turn.</h1>
        <p>The work is still here.</p>
        <Link className="button" href="/">
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
