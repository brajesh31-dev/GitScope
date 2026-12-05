# Working on GitScope

GitScope is static HTML and vanilla JavaScript styled by Tailwind's browser package. Start in [architecture](docs/architecture.md), then use the task procedures in [Project handoff](PROJECT_HANDOFF.md).

## Source rules

- Preserve the existing form, card, footer structure and responsive utility layout for maintenance changes.
- Keep request handling in `script.js` and the HTML shell, brand and metadata in `index.html`.
- Continue using the public unauthenticated GitHub lookup. Keep embedded secrets out of static assets.
- Populate user text through text-safe DOM properties and keep the outbound HTTPS host checks.
- Keep the dormant repository helper documented separately from the UI behavior.
- Keep new publication artifacts on the explicit list in `scripts/site.mjs`.
- Update [Authors](AUTHORS.md) when verified attribution changes.

## Verification

Run the checks from the project root:

```sh
npm ci
npx playwright install chromium
npm run validate
npm test
npm run build
npm run diagrams
npm audit --audit-level=high
```

Use `GITSCOPE_CHROME` for a compatible installed Chrome. Use mocked browser responses for failure scenarios and `node scripts/check-public.mjs api` for a limited public probe. Review multiple widths and keyboard focus for presentation changes.

## Repository operations

Use descriptive conventional commits. Follow the maintainer-authorized branch and publication scope. Deploy through Actions for the project Pages path. Release only after verifying exact candidate SHA, CI, deployment, archive checksums and CDN content. Preserve public tag history.

Keep operational documentation aligned with commands and workflow names. Use explicit evidence for availability, screenshots, releases and historical authorship.
