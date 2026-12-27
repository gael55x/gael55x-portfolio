import Section from '@/components/Section';
import BadgeStudy from '@/components/BadgeStudy';
import { selectedWork } from '@/data/selectedWork';

export default function SelectedWork() {
  return (
    <div id="experience">
      <Section id="work" title="Work">
        <div className="employers">
          {selectedWork.map((employer) => (
            <div className="employer" key={employer.company}>
              <header>
                <h3>{employer.company}</h3>
                <p>{employer.role}</p>
                <p>{employer.dates}</p>
                <p>{employer.location}</p>
                {employer.note && <p>{employer.note}</p>}
              </header>
              <div className="cases">
                {employer.projects.map((item) => (
                  <article key={item.id} id={item.id} aria-labelledby={`${item.id}-title`}>
                    <div>
                      <h4 id={`${item.id}-title`}>{item.title}</h4>
                      <p>{item.result}</p>
                      <details>
                        <summary>How I did it</summary>
                        {item.story.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                        <p>Built with {item.stack.join(', ')}.</p>
                      </details>
                      {item.link && (
                        <a className="text-link" href={item.link.href}>
                          {item.link.label}
                        </a>
                      )}
                    </div>
                    {item.id === 'badge-guru' && <BadgeStudy />}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
