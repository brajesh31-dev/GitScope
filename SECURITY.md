# Security

GitScope is a credential-free static frontend. Its trust boundaries are the form, JSON response, external image and profile-link URLs, the pinned Tailwind browser script and GitHub Actions.

- [Reporting](#reporting)
- [Rendering and input](#rendering-and-input)
- [External resources](#external-resources)
- [Automation and dependencies](#automation-and-dependencies)
- [Verification](#verification)

## Reporting

Send sensitive reports via [GitHub private vulnerability reporting](https://github.com/brajesh31-dev/GitScope/security/advisories/new) if available. Otherwise use the maintainer contact in [MAINTAINERS.md](MAINTAINERS.md). Include the affected SHA or deployed URL, browser and reproduction steps with benign sample data. Keep credentials and sensitive payloads out of public issues.

## Rendering and input

The search handler trims and validates a single account name. The URL segment is encoded and added to a constant GitHub API base. JSON profile data is assigned to the DOM with `textContent`; the HTML template is a fixed string. Keep future templates free of untrusted interpolation. Confirm that HTML-like bio text remains literal via the browser test.

The account link accepts HTTPS on `github.com`. The avatar accepts HTTPS on `avatars.githubusercontent.com`. Userinfo and nondefault ports are rejected. The account link includes `noopener noreferrer`; the avatar uses `no-referrer`.

## External resources

| Dependency | Trust check | Failure behavior |
| --- | --- | --- |
| GitHub API | HTTPS and fixed API host | Card displays an error and Search becomes usable |
| Avatar | Exact allowlisted HTTPS host | Missing or invalid URL removes image |
| Tailwind browser package | Exact jsDelivr version and SRI digest | Browser rejects altered bytes, which can leave default styling |
| GitScope distribution CDN | Release pin plus byte comparison | Use the verified release archive if CDN fails |

The Tailwind browser integration compiles utilities in the browser. The inherited architecture uses that runtime to style both the shell and dynamically rendered card. Keep that dependency and its CSP implications in mind if hosting under additional policies.

## Automation and dependencies

The site uses no browser API token. An Actions secret interpolated into published HTML or JavaScript would become public. Never copy a workflow token into the Pages staging directory. The build copies an explicit file list. Workflow actions use immutable SHAs. Workflow jobs use narrow permissions and avoid elevated token scope for pull-request tests.

Run `npm audit` against the locked tooling dependencies. Review direct and transitive advisory impact separately from deployed browser code. Dependabot covers npm and Actions. Review CodeQL results against the SHA when a scanning run is available.

## Verification

1. Run CI's syntax, browser, audit and documentation checks.
2. Inspect the site artifact allowlist in [scripts/site.mjs](scripts/site.mjs).
3. Verify the browser network destinations and Console.
4. Compare published assets with the source or release commit.
5. Inspect the GitHub Security tab for the repository's available scanning results.

See [Privacy](PRIVACY.md), [Third-party licenses](THIRD_PARTY_LICENSES.md) and [Deployment](docs/deployment.md).
