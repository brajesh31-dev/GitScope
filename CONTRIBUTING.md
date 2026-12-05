# Contributing

GitScope is a two-file static application with separate validation and delivery tooling. Contributions should preserve the inherited form, profile-card layout and public API behavior unless the issue explicitly changes them.

## Start a change

1. Read [Architecture](docs/architecture.md) and [Installation](INSTALLATION.md).
2. Reproduce the problem with a public account or synthetic response.
3. Edit the smallest relevant file.
4. Use the existing request and rendering path.
5. Run `npm run validate`, `npm test`, `npm run build` and any affected manual checks.
6. Update the relevant guide and changelog when behavior or release operations change.

## Code and documentation conventions

| Area | Convention |
| --- | --- |
| Input | Keep the native submit event and no-request validation behavior |
| API | Use unauthenticated known GitHub origins and stub deterministic tests |
| DOM | Treat external data as text and vet URLs |
| UI | Compare narrow and wide layouts, focus appearance and dark colors |
| Docs | Use repo-relative file links and distinguish verified results from procedures |
| History | Use conventional commit summaries and keep unrelated edits separate |
| Dependencies | Pin runtime bytes with SRI and actions with full SHAs |

For example, a profile field fallback change should include a fixture that omits the field, a human-readable label in the card and the matching update to the rendering table. A deployment path change should include a Pages artifact check and a public-byte check at the changed path.

## Review a contribution

Keep description, evidence and effect easy to locate. Describe what the reviewer should look at in the browser, and include both success and recovery behavior for API changes. Follow [Privacy](PRIVACY.md) when attaching logs. Separate sensitive reports through [Security](SECURITY.md).

See [Testing](docs/testing.md), [Support](SUPPORT.md), [Code of conduct](CODE_OF_CONDUCT.md) and [License](LICENSE).
