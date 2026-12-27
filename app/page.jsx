import Image from 'next/image';
import Section from '@/components/Section';
import SelectedWork from '@/components/SelectedWork';
import OpenSourceShowcase from '@/components/OpenSourceShowcase';
import Writing from '@/components/Writing';
import ProofBand from '@/components/ProofBand';
import Socials from '@/components/Socials';
import { email, emailHref, credentials, resumeHref } from '@/data/resume';

const portrait = {
  width: 683,
  height: 1280,
  quality: 90,
  priority: true,
  sizes: '(max-width: 640px) calc(100vw - 40px), 460px',
};

export default function Home() {
  return (
    <>
      <main id="main">
        <section id="home" className="opening" aria-labelledby="hero-title">
          <div className="stage">
            <div className="portrait">
              <div className="poses">
                <Image
                  src="/assets/japan/portrait.jpg"
                  alt="Gaille Amolong in a grey wool coat at a railway crossing, with Mount Fuji behind"
                  {...portrait}
                />
                <Image
                  className="next-frame"
                  src="/assets/japan/portrait-tilt.jpg"
                  alt=""
                  {...portrait}
                />
              </div>
            </div>
            <div className="opening-copy">
              <h1 id="hero-title">
                I ship production AI and security systems and publish the proof.
              </h1>
              <div className="hero-actions">
                <a className="button" href={emailHref}>
                  Email me
                </a>
                <a
                  className="text-link"
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download résumé
                </a>
              </div>
            </div>
            <div className="fuji">
              <Image
                src="/assets/japan/fuji.jpg"
                alt="Snow-capped Mount Fuji above the rooftops of a small town"
                loading="eager"
                fill
                quality={85}
                sizes="(max-width: 800px) 180vw, 100vw"
              />
            </div>
          </div>
        </section>
        <ProofBand />
        <SelectedWork />
        <div className="lake">
          <div className="lake-view">
            <figure className="quote">
              <blockquote>
                “Gaille quickly stood out as a brilliant full-stack developer. He is incredibly
                smart, hardworking, and dedicated, often going the extra mile to deliver
                high-quality work. He communicates openly, collaborates effectively, and uplifts
                those around him.”
              </blockquote>
              <figcaption>
                Sheldon Arthur Sagrado
                <span>Full-stack Developer, Bitwork Solutions</span>
              </figcaption>
            </figure>
            <div className="lake-photo">
              <Image
                src="/assets/japan/lake.jpg"
                alt="Pedal boats moored on a still lake below sunlit hills"
                fill
                sizes="(max-width: 800px) 180vw, 100vw"
              />
            </div>
          </div>
        </div>
        <div className="lift">
          <OpenSourceShowcase />
          <div className="summit">
            <Image
              src="/assets/japan/summit.jpg"
              alt="Wind lifting snow from the summit of Mount Fuji"
              fill
              sizes="(max-width: 800px) 180vw, 100vw"
            />
          </div>
          <Writing />
        </div>
        <Section id="about" title="About">
          <div className="about">
            <div className="about-copy">
              <p className="about-lead">
                Self-taught engineer from Cebu, shipping production software since I was 17.
              </p>
              <p>
                I was the youngest engineer hired at BitWork Solutions in the US and now lead the
                team. I also build the AI and security platform at Willed in Australia.
              </p>
              <p>
                I care about systems that hold up under scrutiny: SIEM pipelines, sandboxed code
                execution, agent tooling with published benchmarks. I write about what breaks along
                the way.
              </p>
              <ul className="credentials">
                {credentials.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      <strong>{item.label}</strong>
                      <span>{item.detail}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <figure className="talk">
                <Image
                  src="/assets/speaker/gailleLecturing-web.jpg"
                  alt="Gaille presenting LSTM architecture to an audience at AI/DATA MiniConf in Cebu"
                  width={1600}
                  height={1066}
                  sizes="(max-width: 800px) calc(100vw - 40px), 640px"
                />
                <figcaption>Sharing the work at AI/DATA MiniConf, Cebu, 2025</figcaption>
              </figure>
            </div>
            <div className="photo">
              <Image
                src="/assets/japan/maple.jpg"
                alt="Gaille standing beneath a red maple"
                width={720}
                height={1280}
                quality={85}
                sizes="(max-width: 800px) calc(100vw - 40px), 520px"
              />
            </div>
          </div>
        </Section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div className="container contact-copy">
            <h2 id="contact-title">Email is fastest.</h2>
            <a className="contact-email" href={emailHref}>
              {email}
            </a>
            <p>I typically reply within one business day.</p>
          </div>
          <div className="dusk">
            <div className="dusk-view">
              <div>
                <Image
                  src="/assets/japan/lawson.jpg"
                  alt="A Lawson convenience store lit up at dusk with Mount Fuji behind it"
                  fill
                  sizes="(max-width: 800px) 180vw, 100vw"
                />
              </div>
              <div>
                <Image
                  src="/assets/japan/storefront.jpg"
                  alt="Gaille outside the same Lawson store, with Mount Fuji rising over its roof"
                  fill
                  sizes="(max-width: 800px) 180vw, 100vw"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container">
          <figure>
            <a
              href="/assets/bir/bir-registration-seal-badge.png"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/assets/bir/bir-registration-seal-badge.png"
                alt="Official BIR Registration Seal Badge with verification QR code and RSN 083RC20250000004138, full size"
                width={1504}
                height={510}
                unoptimized
              />
            </a>
            <figcaption>BIR-registered freelance professional</figcaption>
          </figure>
          <div>
            <a className="text-link" href={resumeHref} target="_blank" rel="noopener noreferrer">
              Full experience and education
            </a>
            <Socials />
            <a className="text-link" href="#home">
              Back to top
            </a>
            <p>© {new Date().getFullYear()} Gaille Amolong. Designed and built in Cebu.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
