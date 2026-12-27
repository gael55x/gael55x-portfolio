# Gaille Amolong — portfolio

Production AI and security systems, with public proof.
Live site: [gailleamolong.vercel.app](https://gailleamolong.vercel.app).

## Development

Node.js 24.x, matching the Vercel build runtime. The version is pinned in
`package.json` and `.nvmrc`.

```sh
npm ci
npm run dev
```

## Validation

```sh
npm run lint
npm run format:check
npm run test:scene
npx knip
npx --no-install snapline scan
npm run build
npm start
# In another terminal:
npx playwright install chromium
npm run test:browser
```

To use installed Chrome: `BROWSER_CHANNEL=chrome npm run test:browser`.
`BASE_URL` changes the test origin; `ARTIFACT_DIR` changes the output directory
(default `/tmp/portfolio-browser-check`). Tests expect a production build.
They cover nine widths, overflow, native disclosures,
keyboard navigation, disclosure transitions, axe accessibility checks, reduced motion, hover/touch/keyboard
3D, resource release, WebGL failure, no-JS content, metadata, résumé and 404 routing.
A focused Node scene check controls frame timestamps to reproduce continuous-input
timing bugs without a GPU. There is no separate TypeScript suite; this repository is JavaScript.

Knip resolves the same `@/*` alias as Next. The single ignored dependency is
Snapline, which is invoked by the existing `.claude/settings.json` lifecycle hooks.
No application files or exports are excluded. Browser tests and build checks remain
the authority for dynamically loaded scene behavior.

## Design and content

The page follows one trip to Mount Fuji, from morning to dusk. The photographs in
`public/assets/japan` are never retouched, tinted or framed. Every section has the same layout: a
photograph on the left that holds still, and words on the right that start on one shared edge.
On phones the photograph sits above the words. Mount Fuji, the lake and the last storefront fill
the screen in between. The recommendation and the contact details sit in the sky of their
photographs, which grow with the text so words never reach the horizon. The palette comes from the
photographs: snow, coat charcoal, asphalt and evergreen. All text uses Source Serif 4 with optical
sizes, self-hosted at build time through `next/font`.

Copy is first person and plain. Numbers appear in sentences, and there are no statistic tiles,
divider lines or technology tags. Longer project explanations use native disclosures. Current jobs
come before past ones, followed by public tools, smaller projects, writing and About. Employment
dates, locations and progression are grouped with the projects in `data/selectedWork.js`; each
employer appears once. The existing `#experience` bookmark leads to this combined history.

Essential content is server rendered.
Vercel Analytics is included only in Vercel builds. Responsive images are optimized
by Next. The share card is static; robots and sitemap use the verified live domain.

Professional outcomes are self-reported. The GitHub figure was read from the public
profile on 27 December 2026. Public benchmark claims link to their methodology and retain the
measurement date, fixture scope, and tradeoffs. Keep that context when updating copy.
Contact/résumé paths live in `data/resume.js`; section order and labels live in
`data/sections.js`. Changing the primary domain requires
updating layout metadata, robots, and sitemap together.

### Hover-driven 3D

`components/BadgeStudy.jsx` controls the interactive badge demonstration. A static poster
shows the relief emblem on its scan bed. Hover loads Three.js and plays Fable's
2.7-second scan-to-vector sequence; pointer movement changes the view. Tap or
Enter plays/replays it. Leaving retracts the geometry over 450ms before releasing
the renderer after a 1.5-second grace period with no rendering. Quick re-entry/replay passes through rest without a hard reset.

Reduced motion keeps the poster on hover and shows a fixed endpoint on deliberate
activation. Scrolling alone never loads WebGL, including on touch. Leaving the
viewport, hiding the tab, changing the motion preference, or losing the context
releases resources. No persistent idle render loop or external model downloads.

`lib/badgeScene.js` owns the stateful GPU lifecycle and finite choreography.
A capped 1.5 DPR and one 1024px shadow map provide contact and depth. The scene uses
procedural geometry and marker patterns, explicitly conceptual rather than a real
ArUco dictionary or production scan. No new animation framework.

After changing the scene, run `BROWSER_CHANNEL=chrome npm run render:study` to
regenerate the content-hashed poster and inspect rest/scan/end frames. This uses
local browser routing and needs no preview server. Rebuild afterward so the
page imports the new poster hash. Keep the poster transparent: the model sits directly
on the page background, and the browser suite checks its alpha channel. Outputs default to `/tmp/portfolio-study`.

### Dependencies

Next 15.5.25 / React 19 replace the vulnerable Next 14 baseline. Next's PostCSS
version is overridden to a patched range and verified by a clean install.
All styling and the small native-element reset live in `app/globals.css`. Tailwind,
its unused theme/build configuration, Framer Motion, and obsolete media were removed.

Native CSS scroll timelines carry one photograph into the next.
The opening eases between two real portraits, both leaning around the collar, so the head tilts;
Mount Fuji then rises in the portrait's exact place and widens to the whole screen. The lake
opens from the page margins to the edges, and each section's photograph stays pinned beside its
words. Disclosures expand over 400ms.
Scroll entrances never hide text or trigger the badge WebGL study.
Unsupported browsers retain native behavior; reduced motion disables these transitions.

## Review evidence

- [Audit and direction](docs/design/audit.md)
- [Original redesign validation](docs/design/validation.md)
- [Fable 3D and motion revision](docs/design/motion-revision.md)

The original redesign was merged as PR #10. Keep this motion revision cohesive
and target `main`. Do not merge automatically. A hosting integration
may create its normal PR preview; local tests do not prove a production deployment.
