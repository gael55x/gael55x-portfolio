/** Current jobs first. Outcomes are self-reported. */
export const selectedWork = [
  {
    company: 'Willed',
    role: 'Senior Software Engineer, AI & Security Platform',
    dates: 'Sep 2025 – Present',
    location: 'Remote, Australia',
    projects: [
      {
        id: 'willed',
        name: 'Willed',
        line: 'Online wills. I built the security monitoring for 180,000+ users.',
        result:
          'I designed and built a custom SIEM, which gives the team detection across the whole platform. I also led the frontend’s move from Quasar to Nuxt.js, and it now performs about 30% better.',
        story: [
          'Willed is a legal-tech platform. It needed real detection, SOC 2 readiness and stronger sign-in without slowing product delivery.',
          'The SIEM runs on event-driven security pipelines, with central alerting and notification routing. I also built agentic security review and engineering workflows, and enforced MFA and account lockout.',
          'The risk of account takeover is lower, and the controls and evidence are aligned with SOC 2. The platform can stand up to enterprise and compliance scrutiny while delivery keeps its pace.',
        ],
        stack: ['Nuxt.js', 'Node.js', 'PostgreSQL', 'OAuth2/OIDC', 'CI/CD'],
        link: { href: 'https://www.willed.com.au/', label: 'willed.com.au' },
      },
      {
        id: 'willed-soc-2',
        result:
          'I lead parts of Willed’s SOC 2 Type I program. I also designed agents that help the team triage vulnerabilities and review code.',
      },
      {
        id: 'willed-app',
        result: 'I improved the UI and UX for version 2 of Willed’s app.',
      },
    ],
  },
  {
    company: 'BitWork Solutions',
    role: 'Lead Software Engineer',
    dates: 'Aug 2023 – Present',
    location: 'Remote, United States',
    note: 'Promoted to lead in May 2025.',
    projects: [
      {
        id: 'badge-guru',
        name: 'Badge Guru',
        line: 'From a badge scan to production art in 30 seconds, down from 10 minutes.',
        result:
          'Getting a badge design ready for production took about 10 minutes of hand work. The computer vision pipeline I built does it in 30 seconds.',
        story: [
          'It starts with a scan of the physical badge. An OpenCV pipeline finds the ArUco markers, reduces the glare and traces the design into production-ready vector art.',
          'Emblem processing used to hold back the whole manufacturing line. It is now about 20 times faster, automated and repeatable, so more units go through each shift without adding headcount.',
          'I’ve worked on it since May 2025.',
        ],
        stack: ['Python', 'OpenCV', 'ArUco', 'FastAPI', 'AWS'],
      },
      {
        id: '8balldesigner',
        name: '8BallDesigner',
        line: 'Checkout, shipping and sign-in for a store with thousands of customers.',
        result:
          'An online store with thousands of customers. I lead the small team behind its checkout, shipping, sign-in and releases.',
        story: [
          'For a store this size, checkout, shipping and sign-in can’t be weak links. I designed the Stripe and GoShippo workflows and reworked sign-in with NextAuth, OAuth2 and OIDC.',
          'I also brought in blue-green deployments with rollback, so a release no longer risks downtime. The team covers frontend, backend, mobile and DevOps, and I’ve led it since May 2025.',
        ],
        stack: ['React/Next.js', 'React Native', 'Stripe', 'PostgreSQL', 'AWS'],
        link: { href: 'https://8balldesigner.com', label: '8balldesigner.com' },
      },
    ],
  },
  {
    company: 'Referrin Health',
    role: 'Contract Software Engineer, Platform & AI Product',
    dates: 'Nov 2025 – Aug 2026',
    location: 'Remote, United States',
    projects: [
      {
        id: 'referrin',
        name: 'Referrin Health',
        line: 'Took major parts of a referral platform from development to controlled beta.',
        result:
          'I owned major parts of the platform as it went from development into a controlled beta, across a network of 5,000+ providers and case managers.',
        story: [
          'I stabilized the referral, organization, provider, waitlist and case-manager workflows. I also set up staging and production environments, CI/CD and end-to-end testing standards.',
          'The Smartforms AI modules I built handle documents and route referrals, so less of the intake is done by hand. I hardened the runtime secrets and encrypted configuration too.',
          'Releases became safer, and healthcare operators got a product that is compliant, predictable and faster at moving patients through referrals.',
        ],
        stack: ['React/Next.js', 'FastAPI', 'PostgreSQL', 'AWS', 'Docker'],
        link: { href: 'https://www.referrinhealth.com/', label: 'referrinhealth.com' },
      },
    ],
  },
  {
    company: 'Brandinghaven / Superfast3D',
    role: 'Project Lead, 3D Rendering & Automation',
    dates: '2025',
    location: 'Independent client, United Kingdom',
    projects: [
      {
        id: 'superfast3d',
        name: 'Superfast3D',
        line: 'Turns a flat logo into 3D, and saved the client $12,000 USD per year.',
        result:
          'I led a project that turns a flat logo into a finished 3D render, and saved the client $12,000 USD per year in compute costs.',
        story: [
          'The renders run on Blender scripts. I directed the move toward previews in the browser and a standard Next.js rendering flow, and kept Blender for premium exports.',
        ],
        stack: ['Blender', 'Python', 'Next.js'],
        link: { href: 'https://www.superfast3d.com/', label: 'superfast3d.com' },
      },
    ],
  },
];
