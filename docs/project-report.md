# GitScope project report

## Abstract

GitScope is a static application that retrieves a public GitHub profile by username and displays a subset of its fields. The project illustrates form input, asynchronous HTTP, JSON handling, safe DOM updates and static deployment. The repository enhancements retain the inherited HTML, Tailwind browser runtime and vanilla JavaScript.

## Problem and objectives

GitHub profiles can be opened directly by URL. The project provides a focused lookup interface for a known account handle with a compact profile card. The technical objective is to trace one public lookup from browser input to a meaningful outcome. The maintenance objective is to test and publish the same source under a deterministic release process.

| Objective | Demonstration |
| --- | --- |
| Accept a username | Submit by click or keyboard |
| Fetch public information | Show one `GET /users/{username}` in DevTools |
| Process nullable JSON | Render a fallback label and retain numeric zero |
| Handle unsuccessful requests | Demonstrate 404, limit and network states in the mock suite |
| Preserve responsive design | Compare 320px and desktop browser captures |
| Demonstrate delivery | Trace commit, Pages deployment, tag and CDN checks |

## Method

1. Inventory the source and hash the original files.
2. Capture the original layout and verify baseline form behavior.
3. Trace the submit event, Fetch API, JSON and profile card bindings.
4. Preserve template structure while correcting status, null handling and HTML trust boundaries.
5. Test ordinary and failure paths with stable fixtures and verify the live API separately.
6. Build an allowlisted static site artifact and compare served files to source.
7. Derive release archives from a tagged commit and verify asset integrity.

## Design and implementation

```mermaid
flowchart TB
    A[Visitor] --> B[Responsive form]
    B --> C[Async JavaScript]
    C --> D[GitHub REST endpoint]
    D --> E{Result}
    E -->|Public JSON| F[Visible profile card]
    E -->|Failure| G[Inline message and live status]
```

`index.html` defines the structure and utility classes. `script.js` listens for native submission and uses the browser Fetch API. A GET is sufficient because lookup reads a resource. The async handler waits for the request without blocking the main event loop. The DOM update goes through fixed HTML plus text-only field assignment.

The retired failure mode was caused by native form navigation competing with an async click handler. Moving the handler to `submit` and calling `preventDefault()` makes both keyboard and pointer paths follow the same flow.

## Evaluation

| Evidence | How to inspect it | Limitation |
| --- | --- | --- |
| Baseline hashes | [Contribution report](../CONTRIBUTION_REPORT.md) | Current snapshot only |
| Browser captures | [README](../README.md#screenshots) | Fixture counts are illustrative |
| Mocked integration | `npm test` | API behavior is simulated |
| Live GitHub probe | `node scripts/check-public.mjs api` | One account and one network route |
| Accessibility | axe and manual procedure | Automated coverage is selective |
| Deployment | Pages byte check and manual visit | Public availability can change |
| Release/CDN | Tag, checksums and pinned asset comparison | Applies to the tested tag |

## Contributions and future scope

The two inherited files supplied the base form, card and API helpers. GitScope's enhancements add safe rendering, reliable form handling and maintainable delivery infrastructure. See the [contribution report](../CONTRIBUTION_REPORT.md) for the exact distinction. Future changes could include verified wider browser coverage, improved wrapping for unusual public display names, and independent assistive-technology testing. Repository listing, analytics and sign-in are outside the demonstrated scope.

## Conclusion

The compact project demonstrates a complete read-only lookup from form to public endpoint and DOM. Release verification depends on the deployed bytes and the tagged source, while fixture-based browser cases make application checks repeatable.

Present the architecture diagram, show the form behavior, then explain the baseline comparison and status checks. Practice with the [viva questions](viva-questions.md).
