![GitScope banner with a magnifying-glass mark](assets/banner.svg)

# GitScope

[![CI](https://github.com/brajesh31-dev/GitScope/actions/workflows/ci.yml/badge.svg)](https://github.com/brajesh31-dev/GitScope/actions/workflows/ci.yml)
[![Pages](https://github.com/brajesh31-dev/GitScope/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/brajesh31-dev/GitScope/actions/workflows/deploy-pages.yml)
[![Release](https://img.shields.io/github/v/release/brajesh31-dev/GitScope)](https://github.com/brajesh31-dev/GitScope/releases)
[![License](https://img.shields.io/github/license/brajesh31-dev/GitScope)](LICENSE)

GitScope is a browser-based GitHub user finder and public profile explorer. Enter an account handle to view its avatar, display name, bio, location, company and public counts. Open the account on GitHub for the rest of its profile.

**[🔎 Open GitScope](https://brajesh31-dev.github.io/GitScope/)** · **[📖 Read the user guide](docs/user-guide.md)** · **[Browse the technical guides](docs/README.md)** · **[🛠 Rate-limit and timeout guide](docs/github-api.md#errors-and-rate-limits)**

## Contents

- [Overview](#overview)
- [Quick start](#quick-start)
- [Screenshots](#screenshots)
- [Architecture](#architecture)
- [Repository map](#repository-map)
- [Browser interface](#browser-interface)
- [GitHub integration](#github-integration)
- [Profile rendering](#profile-rendering)
- [Accessibility and responsive design](#accessibility-and-responsive-design)
- [Browser compatibility and performance](#browser-compatibility-and-performance)
- [Security and privacy](#security-and-privacy)
- [Development and testing](#development-and-testing)
- [Deployment and automation](#deployment-and-automation)
- [Releases and versioning](#releases-and-versioning)
- [CDN usage](#cdn-usage)
- [Search discovery](#search-discovery)
- [Troubleshooting](#troubleshooting)
- [Known limitations and future work](#known-limitations-and-future-work)
- [Maintainer, contributions and attribution](#maintainer-contributions-and-attribution)

## Overview

GitHub account information is available through its website and REST API. GitScope gives people who know an account handle a single-purpose interface to see the public profile basics and continue to GitHub. The application also provides a small example of native form submission, asynchronous HTTP and DOM updates.

### Scope

| Goal | Behavior |
| --- | --- |
| Look up a known GitHub username | One valid submission triggers a public profile request |
| Give a useful result for sparse data | Missing optional fields receive a fallback |
| Support compact interaction | The card updates in place and the form adapts to narrow displays |
| Communicate failure | Validation, network failures, limits and missing accounts have visible messages |
| Publish reproducibly | Pages and release workflows compare deployed or distributed files to source |

The card shows account statistics such as the public repository count. Visitors can use **View Full Profile** to browse an account's repositories or followers directly on GitHub.

## Quick start

### Use the hosted page

1. Open [GitScope](https://brajesh31-dev.github.io/GitScope/).
2. Type a known public handle such as `octocat`.
3. Press **Search** or **Enter**.
4. Select **View Full Profile** to visit the account on GitHub.

### Run locally

Install Git and Node 24, then run:

```sh
git clone https://github.com/brajesh31-dev/GitScope.git
cd GitScope
npm start
```

Open [localhost:8080](http://127.0.0.1:8080/). The local server serves the application and its public metadata. The runtime still needs access to GitHub and the jsDelivr-hosted Tailwind browser script.

For Python or release ZIP instructions see [Installation](INSTALLATION.md).

### Try different input

| Input | Expected outcome |
| --- | --- |
| `octocat` | Fetch the known example account once |
| ` octocat ` | Trim whitespace and perform the same lookup |
| `@octocat` | Prompt for a plain username |
| A full profile URL | Prompt for a plain username |
| Blank | Display a message and return focus to the input |

## Screenshots

Captured in Chrome from the GitScope application. The browser test uses a fixture with illustrative counts and an example avatar so responsive comparisons remain stable. The original baseline captures are retained in the local backup.

#### 320px — Small mobile

Search controls stack and the card remains within the viewport.

![GitScope profile card at 320 pixels](assets/screenshots/profile-320.png)

#### 375px — Mobile

The populated card and footer wrap within a common phone width.

![GitScope profile card at 375 pixels](assets/screenshots/profile-375.png)

#### 425px — Wide mobile

The form retains its stacked layout below the small breakpoint.

![GitScope profile card at 425 pixels](assets/screenshots/profile-425.png)

#### 768px — Tablet

The form uses its horizontal layout.

![GitScope profile card at 768 pixels](assets/screenshots/profile-768.png)

#### 1024px — Small desktop

The centered container limits reading width.

![GitScope profile card at 1024 pixels](assets/screenshots/profile-1024.png)

#### 1440px — Desktop

The page keeps the original centered layout.

![GitScope profile card at 1440 pixels](assets/screenshots/profile-1440.png)

#### 1920px — Wide desktop

The card stays bounded as surrounding space increases.

![GitScope profile card at 1920 pixels](assets/screenshots/profile-1920.png)

## Architecture

![Search form, GitHub REST API and profile card](assets/data-flow.svg)

The app consists of one HTML document with a supporting JavaScript file. Tailwind's pinned browser runtime reads utility classes in the shell and card. The browser itself makes the REST request to GitHub. GitScope has no backend or configuration service.

```mermaid
flowchart LR
    A[Visitor] --> B[HTML form]
    B --> C[JavaScript submit handler]
    C --> D[GitHub users endpoint]
    D --> E[JSON response]
    E --> F[Profile card and status]
```

### Technology stack

| Technology | Responsibility |
| --- | --- |
| HTML | Main landmark, headings, form, document metadata and footer |
| Tailwind CSS browser runtime | Responsive spacing, typography, colors and focus utility classes |
| Vanilla JavaScript | Form events, fetch, JSON and DOM updates |
| GitHub REST API | Public account fields |
| Node and npm | Local serving, validation and build tooling |
| Playwright and axe | Browser regression and automated accessibility checks |
| Mermaid CLI | Documentation diagram validation |
| GitHub Actions | CI, scanning, deployment, README updates, release and CDN checks |
| GitHub Pages and jsDelivr | Website hosting and tagged asset distribution |

See [Architecture and source guide](docs/architecture.md) for actual functions and template bindings.

## Repository map

```text
.
├── index.html
├── script.js
├── assets/
│   ├── logo.svg
│   ├── banner.svg
│   ├── data-flow.svg
│   ├── social.png
│   └── screenshots/
├── scripts/
│   ├── site.mjs
│   ├── browser.test.mjs
│   ├── check-public.mjs
│   ├── validate.mjs
│   ├── diagrams.mjs
│   └── update-readme.mjs
├── docs/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── workflows/
├── sitemap.xml
├── robots.txt
└── humans.txt
```

| File | Edit for | Related evidence |
| --- | --- | --- |
| [index.html](index.html) | Brand, layout shell, accessible form and head metadata | Browser and SEO checks |
| [script.js](script.js) | Search, errors and card rendering | Playwright, public API probe and CodeQL |
| [scripts/site.mjs](scripts/site.mjs) | Static server and deployable asset list | Pages byte comparison |
| [scripts/check-public.mjs](scripts/check-public.mjs) | API, Pages or CDN health checks | Workflow logs |
| [scripts/update-readme.mjs](scripts/update-readme.mjs) | Scheduled status refresh | README workflow and one marked block |
| [docs/README.md](docs/README.md) | Technical guide index | Guide and anchor validation |
| [LICENSE](LICENSE) | MIT terms | Project license |

## Browser interface

### Document elements

The body centers the content and preserves viewport padding. The main region limits its width and places a project heading above the form. A status element serves screen readers. The card starts empty and is filled or replaced with a human-readable status after a submission.

| Region | Behavior |
| --- | --- |
| Title and description | Identify the project and lookup purpose |
| Username input | Accept a plain GitHub account name |
| Search button | Submit the form and temporarily disable while loading |
| Status region | Announce the request and result without moving focus into the card |
| Profile card | Show loading, failure or account details |
| Footer | Identify the maintainer and link to project license and public profiles |

### Styling

Tailwind utilities live alongside the HTML elements they style. The runtime builds the necessary styling in the browser, including classes inserted with the profile card. The form stacks with `flex-col` and uses `sm:flex-row` on wider viewports. The utility colors follow light and dark preferences.

### Events and loading

The form fires a native `submit` event for both keyboard and mouse input. The handler prevents navigation, validates the name and sets the card's busy state. Search is enabled again when the request settles or reaches the 10-second response deadline. This keeps the user on the same page and avoids concurrent duplicate searches.

```mermaid
stateDiagram-v2
    [*] --> Ready
    Ready --> Invalid: invalid submit
    Ready --> Loading: valid submit
    Invalid --> Loading: corrected submit
    Loading --> Profile: valid JSON
    Loading --> Error: failed request
    Profile --> Loading: next valid submit
    Error --> Loading: retry
```

## GitHub integration

### Active endpoint

```text
GET https://api.github.com/users/{username}
Accept: application/vnd.github+json
```

The handler captures the validated account name and encodes the path segment. The request contains no authentication token. The app inspects the status before trying to parse JSON.

### Retained repository helper

`getRepos(username)` builds a request to `/users/{username}/repos?sort=updated`. It remains available in source and is outside the normal submit path. The application does not page through repositories. The displayed repository counter comes from `public_repos` in the profile response.

### Example response

This example uses representative public fields and synthetic values:

```json
{
  "login": "octocat",
  "name": "The Octocat",
  "bio": null,
  "location": null,
  "company": null,
  "public_repos": 0,
  "followers": 0,
  "following": 0,
  "avatar_url": "https://avatars.githubusercontent.com/u/583231?v=4",
  "html_url": "https://github.com/octocat"
}
```

### Rate limits and error handling

| Outcome | What the visitor sees |
| --- | --- |
| Empty input | Enter a GitHub username |
| Invalid input | Account-name format prompt |
| 404 | GitHub user not found |
| 429 or identified rate-limit 403 | Request-limit message |
| Other HTTP failure | GitHub could not complete the request |
| Request exceeds 10 seconds | Timeout message and Search restored; no automatic retry |
| Network or JSON failure | Connection and retry prompt |
| Missing response login | Incomplete profile message |

GitHub enforces a shared public request quota based on the originating IP, as well as secondary safeguards. GitScope makes a single lookup per valid submission and does not retry automatically. If a connected network shares its address with other users, the remaining quota can be lower than expected.

[API endpoints, response lifecycle and verification](docs/github-api.md)

## Profile rendering

`decorateProfileData` replaces the card contents with a fixed template. It then assigns text to each predefined slot. The card makes a separate HTTPS request for the avatar and uses GitHub's `html_url` as the human-facing profile link.

| JSON field | Card element | Fallback |
| --- | --- | --- |
| `name` | Name heading | Account login |
| `login` | @handle and completion status | Invalid profile message if missing |
| `bio` | Text paragraph | No bio available |
| `location` | Location row | N/A |
| `company` | Company row | N/A |
| `public_repos` | Repos count | Em dash |
| `followers` | Followers count | Em dash |
| `following` | Following count | Em dash |
| `avatar_url` | Avatar | Image omitted when missing or invalid |
| `html_url` | View Full Profile | Link omitted when missing or invalid |

Numeric zero is a valid count. Optional values use fallbacks. The profile URL and avatar are checked against expected HTTPS hosts before assignment.

## Accessibility and responsive design

The username input has a programmatic name, the button uses native submit behavior and status updates use a polite live region. Main content has a landmark and its profile heading follows the title. The card uses alt text for public avatars and descriptive text for the GitHub link.

| Width group | Layout emphasis |
| --- | --- |
| 320–425px | Stacked controls, outer padding and readable wrapping |
| 768px | Horizontal form inside a centered card width |
| 1024–1920px | Bounded content width with more surrounding space |

For keyboard and screen-reader review, open the form in a current browser. Tab into the field and submit with Enter. Confirm the input is focused after a validation error. Check the loading and completion announcements and follow the profile link with a keyboard. Zoom to 200% and repeat at a narrow viewport.

Automated axe checks exercise elements of WCAG at two widths. [Accessibility procedure](ACCESSIBILITY.md)

## Browser compatibility and performance

The app uses modern HTML, CSS, Fetch API, URL handling, promises and async JavaScript. Its browser tests use Chromium, and the production dependency on the Tailwind browser runtime makes cross-browser styling a separate verification concern.

Each valid submission has one public profile request plus the avatar request when present. The site uses system fonts and has no app framework bundle. The initial dependency cost includes the browser Tailwind runtime.

| Operation | Useful measurement |
| --- | --- |
| Initial load | Tailwind script status and transfer in Network |
| Profile lookup | Main API request time and response status |
| Card display | Time from request completion to visible heading |
| Image display | Avatar request, decode and dimensions |
| Responsive layout | Document width versus viewport width |

For changes in HTTP behavior, keep API requests bounded and avoid retry loops that can amplify limit failures. Use [Testing](docs/testing.md) to compare checks.

### Inspect a request in DevTools

Open the browser’s **Network** panel before submitting an account. Select the API request and inspect these details:

1. **Request URL** should be on `api.github.com` under `/users/`.
2. **Request method** should be GET.
3. **Status** determines whether the handler proceeds to JSON.
4. **Response body** contains the public fields rendered by GitScope.
5. **Initiator** traces the request to `script.js`.
6. **Response headers** may include GitHub's rate-limit counters.
7. The profile image appears as a separate request to GitHub's avatar host.

To inspect one direct public response:

```sh
curl -i -H 'Accept: application/vnd.github+json' https://api.github.com/users/octocat
```

Treat this as a one-off integration check. The browser suite uses fixtures for repeated behavior checks.

### Debug by layer

| Browser observation | Runtime layer | What to inspect next |
| --- | --- | --- |
| Form controls render with browser defaults | Tailwind delivery | CDN status, blocked third-party scripts and integrity match |
| Invalid input sends no request | Submit guard | Username shape and whitespace trimming |
| Successful API response but no profile | JSON/rendering | Console, account login and fixture field values |
| Profile text appears but avatar is missing | External image | Avatar URL host and resource status |
| Card links to a repository API resource | DOM binding | Confirm the link derives from `html_url` |
| Page reloads on submit | Event handling | Confirm the form's submit listener called `preventDefault()` |

### Compare development and production

| Environment | Where files come from | What to verify |
| --- | --- | --- |
| Local development | Current checkout | Form behavior, external requests and DOM |
| CI browser test | Checkout plus mocked GitHub response | Repeatable UI behavior and diagnostics |
| Pages site | Allowed files from a deployed commit | Correct project-relative paths and live account lookup |
| GitHub release | Exact source tag | Archives, checksums and application version |
| jsDelivr | Immutable tagged file paths | Content type and byte-for-byte equality |

A local source edit becomes available on Pages when the deployment workflow successfully publishes it. A GitHub tag becomes a suitable CDN pin after the release path resolves and its bytes agree with the checkout.

## Security and privacy

- The browser sends an unauthenticated request for a public account.
- Response text goes through `textContent` and URL schemes and hosts are checked separately.
- The external Tailwind browser script uses a version pin and Subresource Integrity.
- The app writes no persistent browser storage and includes no analytics.
- The Pages build only copies enumerated public assets.
- CI uses dedicated jobs and limited GitHub token permissions.

GitHub and jsDelivr receive normal web requests as part of the app's operation. For a sensitive report use the procedure in [Security](SECURITY.md). For data handling see [Privacy](PRIVACY.md).

## Development and testing

### Install test dependencies

```sh
npm ci
npx playwright install chromium
```

Node tooling lives outside the runtime. Use the lockfile to reproduce checks. Chrome can be selected through `GITSCOPE_CHROME` when the test environment has a compatible installation.

### Run checks

```sh
npm run validate
npm test
npm run diagrams
npm audit --audit-level=high
npm run build
node scripts/check-public.mjs api
```

| Check | Expected signal |
| --- | --- |
| Validation | JavaScript syntax, SEO metadata, local assets, branding and Markdown links |
| Tests | Profile rendering, keyboard submit, duplicate gating, errors, width checks and axe |
| Mermaid rendering | Source diagrams render through the CLI |
| Audit | Installed toolchain checked against registry advisories |
| Build | Only allowed public files appear in `_pages/` |
| Live API | The GitHub probe reads a public login and endpoint headers |

### Make a targeted edit

1. Identify the layer involved. Follow [Architecture](docs/architecture.md) to the relevant function.
2. Reproduce with a fixture or a public lookup.
3. Update the smallest source area.
4. Keep responsive and accessibility behavior covered.
5. Update the relevant technical guide.
6. Run targeted local checks and examine the diff before publication.

To customize the project base URL, update the canonical, sitemap and social paths together. Keep relative local asset references. The runtime does not require a dotenv file. See [Contributing](CONTRIBUTING.md).

## Deployment and automation

### Pages workflow

The workflow copies the HTML, JS and public assets to `_pages/`. The build job uploads a Pages artifact. The deploy job publishes it under the `github-pages` environment using Pages and OIDC permissions. A verification job compares the served content with the same checkout.

```mermaid
flowchart TD
    A[Push site changes to main] --> B[Validate and stage website]
    B --> C[Upload Pages artifact]
    C --> D[Deploy and verify bytes]
    D --> E[Live project site]
```

The project uses `/GitScope/` as its Pages base. The HTML expects the script and assets relative to that directory. See [Deployment](docs/deployment.md) for setup and recovery.

### Workflow inventory

| Workflow | Purpose |
| --- | --- |
| [CI](.github/workflows/ci.yml) | Browser, documentation, audit, build and live API checks |
| [CodeQL](.github/workflows/codeql.yml) | Static JavaScript analysis |
| [Deploy Pages](.github/workflows/deploy-pages.yml) | Build, publish and validate site |
| [Release](.github/workflows/release.yml) | Package and publish a gated tag |
| [CDN check](.github/workflows/cdn-check.yml) | Compare tagged release assets via jsDelivr |
| [Update README](.github/workflows/readme-update.yml) | Refresh repository and verification status |
| [Dependabot](.github/dependabot.yml) | Track npm and Actions dependency updates |

### Status refresh

The status workflow runs at 09:00 and 21:00 IST, and can be dispatched manually. It updates the marked block only when actual values change. A workflow link records the SHA for the run it describes.

<!-- status:start -->
| Signal | Latest value |
| --- | --- |
| Stars / forks | 0 / 0 |
| Markdown guides (root and docs/) | 32 |
| CI, browser tests and live API | [success · ba40420](https://github.com/brajesh31-dev/GitScope/actions/runs/47511551484) |
| Pages deployment | [success · ba40420](https://github.com/brajesh31-dev/GitScope/actions/runs/47511551546) |
| Latest release | [v1.0.1](https://github.com/brajesh31-dev/GitScope/releases/tag/v1.0.1) |
| CDN check for release tag | [success · ba40420](https://github.com/brajesh31-dev/GitScope/actions/runs/47511723473) |
<!-- status:end -->

## Releases and versioning

GitScope uses `vMAJOR.MINOR.PATCH` tags. A published version represents one immutable release commit. When the released site needs a correction, use a new patch tag and re-run verification.

### Release workflow

1. Verify CI and Pages succeeded for the candidate SHA.
2. Create a tag on that commit and push it.
3. Dispatch **Release** for the tag.
4. Confirm the release and verify downloaded files using `SHA256SUMS`.
5. Dispatch the CDN verification workflow.
6. Review the public site and pinned release assets.

| Artifact | Use |
| --- | --- |
| Source ZIP and TAR.GZ | Inspect, archive or rebuild the tagged repository |
| Website ZIP | Extract and serve static files |
| SHA256SUMS | Verify that downloaded artifacts match their published digests |

```sh
sha256sum -c SHA256SUMS
```

PowerShell users can compare an artifact independently with `Get-FileHash -Algorithm SHA256`. Keep the checksum file next to the archive it describes.

[Release list](https://github.com/brajesh31-dev/GitScope/releases) · [Changelog](CHANGELOG.md) · [Release gates](docs/deployment.md#release-gates)

### Audit a published revision

Start from a clean checkout of the release commit. The release detail page and the workflow log give the tag and SHA. Check both before comparing artifacts:

```sh
git rev-parse 'v1.0.1^{commit}'
git diff --stat v1.0.1..main
node scripts/check-public.mjs pages
node scripts/check-public.mjs cdn v1.0.1
```

The Pages check compares the current public website to the checked-out files. The CDN check compares tagged asset paths to the same source. For a later release, use that release's tag and checkout. If Pages now serves a newer revision, run the Pages comparison from that revision instead.

| Verification question | Evidence |
| --- | --- |
| Did the candidate source pass tests? | CI run head SHA and success |
| Did the same source deploy? | Deploy Pages run with a successful byte verification job |
| Did archives come from the tag? | Release workflow checkout SHA and archive checksums |
| Is the CDN returning the tagged assets? | CDN verification run title and GET byte checks |
| Did maintainer status refresh after publication? | README workflow and links in the status snapshot |

When inspecting logs, compare the exact run's SHA. A bot commit that changes only README status may appear after the release commit. It leaves the website source and the published tag unchanged.

### Verify a downloaded website ZIP

1. Download `SHA256SUMS` and the ZIP from the same release.
2. Recompute SHA-256 for the ZIP and compare the two hexadecimal strings.
3. Extract into an empty directory and confirm that it contains `index.html`, `script.js`, `LICENSE` and the deployed assets.
4. Serve it with a local static server and submit a known handle once.
5. Confirm the card and profile link behave the same as the hosted site.

## CDN usage

The public GitHub-backed jsDelivr route uses `owner/repo@tag/path`. Keep the full semantic tag when referencing an asset from another page. The site itself keeps local relative asset references.

```html
<link rel="icon" type="image/svg+xml"
      href="https://cdn.jsdelivr.net/gh/brajesh31-dev/GitScope@v1.0.1/assets/logo.svg">
<script defer
        src="https://cdn.jsdelivr.net/gh/brajesh31-dev/GitScope@v1.0.1/script.js"></script>
```

The app script expects form and profile elements from the same revision. Load the compatible released markup and its Tailwind dependency. For a full working copy, prefer the site archive.

| Tagged path | Consumer |
| --- | --- |
| `script.js` | Matching GitScope HTML |
| `assets/logo.svg` | Brand icon |
| `assets/banner.svg` | Documentation and website artwork |
| `assets/social.png` | Raster social preview |

The verification tool checks HTTP responses, MIME types and exact file bytes. If DNS, network policy or caching blocks the CDN, serve the file locally from the verified site ZIP. Details and integration checks are in [CDN](docs/cdn.md).

## Search discovery

The HTML includes page title and description, author metadata, canonical URL, Open Graph and X cards, and JSON-LD for the maintainer, website and app. The project lists both `brajesh31` and `brajesh31-dev` as documented maintainer aliases, with active personal links using the verified profile and portfolio.

The sitemap lists one project page. Dynamic third-party results stay in the visitor's current browser session. Search Console and Bing verification require the maintainer's access to their corresponding properties. The [SEO guide](docs/seo.md) covers these procedures, the project-path robots limitation and inspection steps.

## Troubleshooting

| Problem | First check | Guide |
| --- | --- | --- |
| Blank or malformed username | Plain handle and visible validation | [User guide](docs/user-guide.md) |
| Valid-looking handle gets 404 | Exact account spelling and current public username | [API](docs/github-api.md#errors-and-rate-limits) |
| Limit response | Status, remaining and retry header | [API](docs/github-api.md#errors-and-rate-limits) |
| Unstyled page | Browser Tailwind request, SRI and network | [Installation](INSTALLATION.md#troubleshoot-setup) |
| Missing avatar | Avatar host and network policy | [Architecture](docs/architecture.md#rendering-contract) |
| Broken Pages asset | Public project base and verified deployment SHA | [Deployment](docs/deployment.md#recovery) |
| CDN file differs | Version tag, path and exact bytes | [CDN](docs/cdn.md#verification) |
| CI diagram fails | Parser output and Chrome configuration | [Testing](docs/testing.md#commands) |

### Frequently asked questions

**Does GitScope need an API key?** Public lookup runs unauthenticated.

**Where are individual repos and followers?** Open the profile on GitHub. The card displays their public counts.

**Why does N/A appear?** The account did not supply a value for an optional field.

**Can I run the app without the internet?** The shell can load locally, but the styling runtime and API lookups need access to their external hosts.

**How should I share a bug?** Include public or fixture data only and use the relevant issue template. See [Support](SUPPORT.md).

## Known limitations and future work

- Lookup accepts one exact account name at a time.
- The interface reflects public profile fields returned by GitHub.
- GitHub API quotas and network restrictions can temporarily block requests.
- Browser tests target Chromium and automated accessibility checks are selective.
- The inherited styling runtime is fetched externally.
- The app has no repository browsing UI or authenticated profile view.

[Roadmap](ROADMAP.md) tracks evidence-driven improvements. [Project report](docs/project-report.md) and [viva questions](docs/viva-questions.md) cover architecture, testing and delivery for academic presentation.

## Maintainer, contributions and attribution

GitScope is maintained by Brajesh Kumar, [brajesh31-dev](https://github.com/brajesh31-dev), previously known as `brajesh31`. The [portfolio](https://brajesh31.com/) and [maintainer page](MAINTAINERS.md) provide verified public contact and profile information.

The originally supplied application consisted of HTML and JavaScript. The repository enhancements preserve its compact responsive layout and API integration while correcting form submission, handling missing and failed data, and adding validation and publication infrastructure.

- [Contribute](CONTRIBUTING.md) or read the [code of conduct](CODE_OF_CONDUCT.md).
- Compare source hashes and original functionality in the [contribution report](CONTRIBUTION_REPORT.md).
- GitScope is provided under the [MIT License](LICENSE).

Made with 💛 by brajesh31-dev.
