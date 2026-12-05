# Testing and evidence

The suite exercises the app in Chromium from the same entry point visitors use. GitHub profile responses are intercepted and replaced with public-looking sample data. A separate command makes a real request to GitHub's API.

- [Commands](#commands)
- [Checks](#checks)
- [Manual verification](#manual-verification)
- [Baseline comparison](#baseline-comparison)
- [Release verification](#release-verification)

## Commands

```sh
npm ci
npx playwright install chromium
npm run validate
npm test
npm run build
node scripts/check-public.mjs api
npm audit --audit-level=high
```

Run `npm run diagrams` to render Mermaid sources with Mermaid CLI. Set `GITSCOPE_CHROME` to a compatible local Chrome path if the bundled Chromium is absent.

## Checks

| Check | Signal |
| --- | --- |
| Source and document validation | JavaScript syntax, required SEO fields, same local paths, links and heading anchors |
| Seven viewport runs | Successful username lookup and no document-level horizontal overflow |
| Keyboard form submit | Enter submits and updates the card without navigation |
| axe | Selected WCAG tags on two responsive widths in the populated state |
| Form failure test | Invalid input, missing profile, rate limit, offline and recovery |
| Duplicate in-flight submit | Only the first submit makes a request until completion |
| Render safety | HTML-like profile text stays literal, zero remains zero and foreign URLs are excluded |
| Live API | Account login, profile host and rate-limit response header |
| Dependency audit | Published advisories on the npm toolchain |
| Pages and CDN | Returned byte equality against source files |

The test waits for the form to have flex layout before inspecting responsive behavior. That verifies Tailwind is available and distinguishes a styled responsive test from an unstyled screenshot. The seven fixture screenshots use stable synthetic counts.

## Manual verification

1. Open the browser's Console and Network panels.
2. Try a real profile query once.
3. Confirm a single request finishes successfully and the browser loads the profile avatar.
4. Follow the profile link. Inspect the destination host without using a token.
5. Validate one empty input and one unknown account.
6. Switch to a narrow viewport and check for clipping, keyboard focus and footer wrapping.
7. Compare the published asset values and the Console with the local source revision.

Axe does not perform exhaustive manual assistive-technology review. The workflow targets Chromium. See [Accessibility](../ACCESSIBILITY.md) for dark mode, keyboard and zoom review.

## Baseline comparison

Set `GITSCOPE_BASELINE` to the directory containing the backed-up original files and `GITSCOPE_SCREENSHOTS` to the path where the browser should save its captures. In this mode the test records the original layout and confirms the native reload that prevented results from persisting. Use the original hashes in [Contribution report](../CONTRIBUTION_REPORT.md) to match the baseline files. Clear `GITSCOPE_BASELINE` to exercise the revised application.

## Release verification

Check the successful CI and Pages runs share the candidate commit SHA. On the released revision use the CDN check and verify that the remote ZIP checksums match. The release gate and artifact procedures live in [Deployment](deployment.md) and [CDN](cdn.md).
