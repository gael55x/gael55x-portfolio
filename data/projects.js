/** Benchmark claims link to the methodology, with the original date and scope. */
export const openSource = [
  {
    id: 'codemm',
    name: 'Codemm',
    line: 'Turns what you want to learn into lessons and exercises.',
    description: [
      'An open-source app for self-learners. Your own coding agent turns what you want to learn into a roadmap, personalized lessons and coding exercises, with hints when you get stuck.',
      'Every exercise is checked against its tests, and your code is graded in an offline Docker sandbox. It’s written in TypeScript and works with coding agents over MCP.',
    ],
    github: 'https://github.com/iignaite/Codemm',
    website: 'https://codemm.vercel.app/',
    launchVideo: 'https://www.facebook.com/share/v/17iA4UsfcP/',
    video: '/assets/codemm/codemm-launch.mp4',
    poster: '/assets/codemm/codemm-launch-poster.jpg',
  },
  {
    id: 'snapline',
    name: 'Snapline',
    line: 'Stops a coding agent when its UI drifts from your design system.',
    description: [
      'Keeps AI-generated interfaces on your design system. It scans TSX with the TypeScript compiler, no LLM involved, and stops a coding agent mid-task with the exact repair to make.',
      'It runs in Claude Code’s lifecycle hooks, so the agent can’t finish until severe drift is fixed. In my July 2026 experiment, 0 of 30 runs drifted.',
    ],
    benchmark:
      'This is historical fixture evidence from Claude Code, measured in July 2026. The repair loops added about 15% to the median run time compared with the agent on its own.',
    github: 'https://github.com/gael55x/Snapline',
    npm: 'https://www.npmjs.com/package/@usesnapline/cli',
    evidence: 'https://github.com/gael55x/Snapline/blob/main/docs/benchmark.md',
  },
  {
    id: 'grape',
    name: 'Grape',
    line: 'Sends a coding agent only what it hasn’t already seen.',
    description: [
      'Coding agents keep rereading the same repo. Grape tracks what an agent has already seen in a session and sends only what is new, changed, pinned or stale.',
      'It compiles that context from the repository, and works over MCP or the command line. In my June 2026 tests, the second turn needed 31–52% less context.',
    ],
    benchmark:
      'That is body-token context, measured on three fixture repositories that had not changed between turns. These are fixture results, not production savings.',
    github: 'https://github.com/gael55x/Grape',
    npm: 'https://www.npmjs.com/package/grape-context',
    evidence: 'https://github.com/gael55x/Grape/blob/main/docs/v1/quality/benchmarks.md',
  },
];

export const projects = [
  {
    name: 'LayeredMemoryTrader',
    description:
      'Trading agents that debate, with short-, mid- and long-term memory. A research project with backtests.',
    href: 'https://github.com/gael55x/LayeredMemoryTrader',
  },
  {
    name: 'BuhAI',
    description:
      'A mobile prototype of a diabetes assistant in Bisaya, exploring glucose forecasting and meal-context retrieval.',
    href: 'https://github.com/gael55x/BuhAI',
  },
  {
    name: 'DSA Visualizer',
    description: 'For learning data structures and algorithms by stepping through them.',
    href: 'https://dsa-visualizer-nine.vercel.app/',
  },
  {
    name: 'Minglanilla Science HS',
    description:
      'Volunteer work. The school’s news and admissions web app, built with Django and PostgreSQL.',
  },
  {
    name: 'Ren',
    description:
      'A React Native app with sentiment-aware flows and adaptive motivational content, backed by Flask, TensorFlow and NLTK. Designed, built and shipped in one week.',
    href: 'https://github.com/gael55x/Ren',
  },
  {
    name: 'PhEASYCS',
    description:
      'A physics Q&A bot from high school, built on TensorFlow NLP with TF-IDF features. It placed 4th in the Division Science & Technology Fair.',
    href: 'https://github.com/gael55x/PhEASYCS',
  },
];
