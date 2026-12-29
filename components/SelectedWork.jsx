import Image from 'next/image';
import BadgeStudy from '@/components/BadgeStudy';
import Tile from '@/components/Tile';
import { featured, products } from '@/data/cases';
import { selectedWork } from '@/data/selectedWork';

export default function SelectedWork() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <h2 id="work-title">Products I’ve built and kept running.</h2>
      <div className="tiles">
        <Tile item={featured}>
          <BadgeStudy />
        </Tile>
        {products.map((item) => (
          <Tile item={item} key={item.id} />
        ))}
      </div>
      <div id="experience" className="beside">
        <div className="photo">
          <Image
            src="/assets/japan/maple.jpg"
            alt="Gaille standing beneath a red maple"
            width={720}
            height={1280}
            sizes="(max-width: 800px) 100vw, 460px"
          />
        </div>
        <div>
          <h3>Where I’ve worked</h3>
          <ul className="rows">
            {selectedWork.map((employer) => (
              <li className="employer" key={employer.company}>
                <strong>{employer.company}</strong>
                <span className="quiet">{employer.dates}</span>
                <p>
                  {employer.role}. {employer.location}. {employer.note}
                </p>
                {employer.projects
                  .filter((project) => !project.line)
                  .map((project) => (
                    <p key={project.id}>{project.result}</p>
                  ))}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
