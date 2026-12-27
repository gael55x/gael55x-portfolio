import Image from 'next/image';

/** One photograph mounted across the six leaves of a Japanese folding screen. */
export default function FoldingScreen({ name, alt, priority, className = '' }) {
  return (
    <div className={`byobu ${className}`}>
      {[0, 1, 2, 3, 4, 5].map((leaf) => (
        <div className="leaf" key={leaf}>
          <div className="leaf-view">
            <Image
              src={`/assets/japan/${name}.jpg`}
              alt={leaf === 0 ? alt : ''}
              fill
              priority={priority}
              quality={85}
              sizes="(max-width: 800px) 180vw, 100vw"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
