import { proofPoints } from '@/data/proof';

export default function ProofBand() {
  return (
    <ul className="proof container" aria-label="Track record">
      {proofPoints.map((point) => (
        <li key={point.label}>
          <a href={point.href}>
            <strong>{point.value}</strong>
            <span>{point.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
