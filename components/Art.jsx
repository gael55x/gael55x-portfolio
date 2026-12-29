import Image from 'next/image';

const range = (length) => Array.from({ length }, (_, i) => i);
const grid = (columns, rows) =>
  range(columns * rows).map((i) => [i % columns, Math.floor(i / columns)]);

function Watch() {
  return (
    <svg viewBox="0 0 520 400">
      {grid(17, 13).map(([x, y]) =>
        x === 11 && y === 4 ? null : (
          <circle key={`${x}-${y}`} cx={20 + x * 30} cy={20 + y * 30} r="4" fill="var(--coat)" />
        ),
      )}
      <circle className="art-sun" cx="350" cy="140" r="86" fill="var(--signal)" />
    </svg>
  );
}

function EightBall() {
  return (
    <Image
      className="art-ball"
      src="/assets/work/8ball.jpg"
      alt=""
      width={900}
      height={900}
      sizes="(max-width: 800px) 80vw, 420px"
    />
  );
}

function Routes() {
  const lines = [
    'M-10 60 H150 L290 200 H530',
    'M-10 130 H140 L210 200 H530',
    'M-10 270 H140 L210 200 H530',
    'M-10 340 H150 L290 200 H530',
  ];
  return (
    <svg viewBox="0 0 520 400" fill="none" strokeWidth="14">
      {lines.map((d) => (
        <path key={d} d={d} stroke="#fff" opacity="0.32" />
      ))}
      <path className="art-route" d={lines[3]} pathLength="1" stroke="#fff" />
      {[
        [70, 60],
        [70, 130],
        [70, 270],
        [70, 340],
        [390, 200],
      ].map(([cx, cy], i) => (
        <circle
          key={cy}
          cx={cx}
          cy={cy}
          r={i === 4 ? 30 : 15}
          fill="var(--evergreen)"
          stroke="#fff"
          strokeWidth={i === 4 ? 14 : 9}
        />
      ))}
    </svg>
  );
}

function Extrude() {
  const mark = 'M0 118 L78 0 L96 18 L112 2 L128 18 L146 0 L224 118 Z';
  const stack = range(27).reduce(
    (above) => (
      <>
        <path d={mark} fill="#7d2a17" />
        <g className="art-layer">{above}</g>
      </>
    ),
    <path d={mark} fill="#fff" />,
  );
  return (
    <svg viewBox="0 0 520 400">
      <g transform="translate(66 138) scale(1.5)">{stack}</g>
    </svg>
  );
}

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
    <svg viewBox="0 0 520 400" preserveAspectRatio="xMidYMid slice">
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
    <svg viewBox="0 0 520 400">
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

const drawings = {
  willed: Watch,
  '8balldesigner': EightBall,
  referrin: Routes,
  superfast3d: Extrude,
  snapline: Paving,
  grape: Grapes,
};

export default function Art({ id }) {
  const Drawing = drawings[id];
  return (
    <div className={`art art-${id}`} aria-hidden="true">
      <Drawing />
    </div>
  );
}
