import Section from '@/components/Section';
import BadgeStudy from '@/components/BadgeStudy';
import { selectedWork } from '@/data/selectedWork';

export default function SelectedWork() {
  return (
    <div id="experience">
      <Section
        id="work"
        title="Work"
        photo={{ src: '/assets/japan/maple.jpg', alt: 'Gaille standing beneath a red maple' }}
      >
        {selectedWork.map((employer) => (
          <div className="employer" key={employer.company}>
            <header>
              <h3>{employer.company}</h3>
              <p>{employer.role}</p>
              <p>
                {employer.dates}. {employer.location}. {employer.note}
              </p>
            </header>
            {employer.projects.map((item) => (
              <article key={item.id} id={item.id} aria-labelledby={`${item.id}-title`}>
                <h4 id={`${item.id}-title`}>{item.title}</h4>
                <p>{item.result}</p>
                {item.id === 'badge-guru' && <BadgeStudy />}
                {item.story && (
                  <details>
                    <summary>How I did it</summary>
                    {item.story.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <p>Built with {item.stack.join(', ')}.</p>
                  </details>
                )}
                {item.link && (
                  <a className="text-link" href={item.link.href}>
                    {item.link.label}
                  </a>
                )}
              </article>
            ))}
          </div>
        ))}
      </Section>
    </div>
  );
}
