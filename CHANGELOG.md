# Changelog

## v1.0.1 — 2026-12-05

- Removed the legacy credit and notice documents from the current repository, website bundle, and release archives. The MIT license remains included.

## v1.0.0 — 2026-12-05

First GitScope release candidate for the inherited browser-based GitHub user finder. See [Releases](https://github.com/brajesh31-dev/GitScope/releases) for published artifacts.

### Fixed

- Prevented native form reload during an asynchronous search.
- Rendered GitHub response values as text and validated avatar/profile-link URLs.
- Corrected company casing and used GitHub's human-facing `html_url`.
- Handled missing profile fields, empty or malformed input, GitHub limits and network failures.
- Blocked a second submission while the active search is in flight.

### Added

- GitScope branding, maintainer metadata, SVG assets, screenshot evidence and sitemap.
- Browser and accessibility checks, live API probe, metadata validation and Mermaid rendering.
- Pages, CodeQL, release, README refresh and CDN workflow verification.
- MIT license, source checksums, and project-specific technical guides.

### Preserved

The responsive HTML layout, Tailwind browser styling, JavaScript profile card, public API endpoints and dormant repository fetch helper retain their original roles. The [contribution report](CONTRIBUTION_REPORT.md) records the source baseline. No earlier tagged GitScope release was present when the target repository was inspected.
