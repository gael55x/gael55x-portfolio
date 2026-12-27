import Section from '@/components/Section';
import BadgeStudy from '@/components/BadgeStudy';
import { selectedWork } from '@/data/selectedWork';

export default function SelectedWork() {
  return (
    <div id="experience">
      <Section id="work" title="Impact at scale">
        {selectedWork.map((employer) => (
          <div className="employer" key={employer.company}>
            <header>
              <h3>{employer.company}</h3>
              <p>{employer.role}</p>
              <p className="quiet">{employer.dates}</p>
              <p className="quiet">{employer.location}</p>
              {employer.note && <p className="quiet">{employer.note}</p>}
            </header>
            <div className="cases">
              {employer.projects.map((item) => (
                <article key={item.id} id={item.id} aria-labelledby={`${item.id}-title`}>
                  <h4 id={`${item.id}-title`}>{item.title}</h4>
                  {item.dates && <p className="quiet case-dates">{item.dates}</p>}
                  <p className="case-result">{item.result}</p>
                  {item.id === 'badge-guru' && <BadgeStudy />}
                  <details>
                    <summary>How it was done</summary>
                    <dl>
                      <dt>Problem</dt>
                      <dd>{item.problem}</dd>
                      <dt>Approach</dt>
                      <dd>{item.action}</dd>
                      <dt>Business impact</dt>
                      <dd>{item.business}</dd>
                    </dl>
                  </details>
                  <Stack items={item.stack} />
                  {item.link && (
                    <a className="text-link" href={item.link.href}>
                      {item.link.label}
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        ))}
      </Section>
    </div>
  );
}

export function Stack({ items }) {
  return (
    <ul className="stack" aria-label="Built with">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
