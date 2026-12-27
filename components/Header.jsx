import Link from 'next/link';
import { sections } from '@/data/sections';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <Link className="wordmark" href="/#home">
          Gaille Amolong
        </Link>
        <nav aria-label="Main navigation">
          {sections.map(({ id, label, secondary }) => (
            <Link key={id} href={`/#${id}`} className={secondary ? 'nav-secondary' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
