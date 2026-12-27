import Image from 'next/image';

export default function Section({ id, title, photo, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="side">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          quality={85}
          sizes="(max-width: 800px) 135vw, 70vw"
        />
      </div>
      <div className="words">
        <h2 id={`${id}-title`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}
