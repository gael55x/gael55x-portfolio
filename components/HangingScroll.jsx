import Image from 'next/image';

/** A portrait mounted as a hanging scroll. */
export default function HangingScroll({ name, alt }) {
  return (
    <div className="kakejiku">
      <div className="mount">
        <Image
          src={`/assets/japan/${name}.jpg`}
          alt={alt}
          width={720}
          height={1280}
          quality={90}
          sizes="(max-width: 800px) calc(100vw - 80px), 420px"
        />
      </div>
    </div>
  );
}
