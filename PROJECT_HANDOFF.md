# Project handoff

This guide is for the next GitScope maintainer. The runtime is a two-file static app. Repository maintenance adds Node scripts and GitHub Actions around the application.

## Locate and change code

| Change | Source | Required check |
| --- | --- | --- |
| Title, form or footer | `index.html` | Keyboard behavior, metadata and styled layout |
| Profile fields and error handling | `script.js` | Mocked responses and one live request |
| Logo and graphics | `assets/` | Deployment allowlist and content type |
| Add a deployed file | `scripts/site.mjs` | Stage and verify artifact paths |
| Screenshots and accessibility | `scripts/browser.test.mjs` | Stable fixture and seven viewport widths |
| Scheduled status | `scripts/update-readme.mjs` | One marker block and no-op on identical inputs |

## Daily maintenance

1. Read workflow outcomes for the revision you are investigating.
2. Reproduce API behavior locally using the browser fixture or limited live probe.
3. Inspect the published bytes when diagnosing deployment.
4. Patch the source file and update relevant docs.
5. Run tests and publish according to the issue scope.

```mermaid
flowchart LR
    A[Report and exact SHA] --> B[Reproduce locally]
    B --> C[Patch affected file]
    C --> D[Run CI and browser check]
    D --> E[Deploy through Actions]
    E --> F[Compare public bytes]
```

## Release continuity

Update the changelog and select a semantic version. Verify candidate CI and Pages on its SHA. Push the new tag without moving existing tags. Dispatch Release, verify artifact SHA-256 and dispatch CDN check. When updating the README snapshot, confirm the source verification run links reference the appropriate revision.

## Open maintenance areas

- Manual screen-reader and browser-family coverage.
- Social preview settings and provider-owned indexing verification.
- Review UI for long profile values without redesigning the card.

Read [Install](INSTALLATION.md), [API](docs/github-api.md), [Deployment](docs/deployment.md), [CDN](CDN.md) and [Contributions](CONTRIBUTION_REPORT.md).
