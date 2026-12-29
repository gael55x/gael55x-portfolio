import Image from 'next/image';

const range = (length) => Array.from({ length }, (_, i) => i);
const grid = (columns, rows) =>
  range(columns * rows).map((i) => [i % columns, Math.floor(i / columns)]);

function Paving() {
  const block = (x, y, className) => (
    <g key={`${x}-${y}`} transform={`translate(${x * 106 - 3} ${y * 106 - 12})`}>
      <g className={className}>
        <rect width="102" height="102" fill={className ? '#fff3cf' : 'var(--paving)'} />
        {grid(5, 5).map(([dx, dy]) => (
          <circle key={`${dx}-${dy}`} cx={13 + dx * 19} cy={13 + dy * 19} r="6" fill="#c98a12" />
        ))}
      </g>
    </g>
  );
  return (
    <svg viewBox="0 0 520 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {grid(5, 4)
        .filter(([x, y]) => x !== 3 || y !== 1)
        .map(([x, y]) => block(x, y))}
      {block(3, 1, 'art-block')}
    </svg>
  );
}

function Grapes() {
  const rows = [4, 5, 4, 3, 2];
  const fresh = new Set(['1-4', '3-2', '4-1', '4-0']);
  return (
    <svg viewBox="0 0 520 400" aria-hidden="true">
      <path d="M260 14 V62" stroke="var(--evergreen)" strokeWidth="9" strokeLinecap="round" />
      {rows.flatMap((count, y) =>
        range(count).map((x) => {
          const isFresh = fresh.has(`${y}-${x}`);
          const at = { cx: 260 + (x - (count - 1) / 2) * 66, cy: 84 + y * 58 };
          return (
            <g key={`${y}-${x}`}>
              <circle {...at} r="31" fill="none" stroke="var(--grape)" strokeWidth="2.5" />
              <circle
                {...at}
                className={isFresh ? undefined : 'art-seen'}
                r="32"
                fill="var(--grape)"
                opacity={isFresh ? 1 : 0.1}
              />
            </g>
          );
        }),
      )}
    </svg>
  );
}

const drawings = { snapline: Paving, grape: Grapes };

export default function Art({ id, name, sizes = '(max-width: 800px) 100vw, 640px' }) {
  const Drawing = drawings[id];
  return (
    <div className={`art art-${id}`}>
      {Drawing ? (
        <Drawing />
      ) : (
        <Image
          src={`/assets/work/${id}.jpg`}
          alt={`The ${name} front page`}
          width={1920}
          height={1477}
          sizes={sizes}
        />
      )}
    </div>
  );
}
