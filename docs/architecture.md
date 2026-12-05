# Architecture and source guide

GitScope runs in one browser document. The page owns the search input, button, live status and profile card. JavaScript uses the public GitHub REST API and updates that card. The deployment path on GitHub Pages affects relative assets. GitHub API calls use their own absolute origin.

- [Runtime components](#runtime-components)
- [HTML and styling](#html-and-styling)
- [JavaScript entry points](#javascript-entry-points)
- [Search flow](#search-flow)
- [Rendering contract](#rendering-contract)
- [Change boundaries](#change-boundaries)

## Runtime components

```mermaid
flowchart LR
    A[Search form] --> B[Submit handler]
    B --> C[GitHub users endpoint]
    C --> D[JSON response]
    D --> E[Fixed card markup]
    E --> F[Browser DOM]
    B --> G[Live status]
```

| Component | File or owner | Responsibility |
| --- | --- | --- |
| Document head | [index.html](../index.html) | Page title, crawler metadata, viewport, favicon and Tailwind loader |
| Form shell | [index.html](../index.html) | Label, input, search button and focus order |
| Status | [index.html](../index.html) | Polite live region read separately from the card |
| Profile card | [script.js](../script.js) | Populate fixed markup with response data |
| Styling | Tailwind browser package | Interpret utilities present in the document and inserted markup |
| Request transport | Browser Fetch API | Exchange JSON with `api.github.com` |
| Avatar | GitHub avatar host | Serve the public profile image indicated by the API |

## HTML and styling

The `main` container places the title, form, card and footer in a vertical sequence. The body centers it within the viewport and maintains outer padding. The container's `max-w-xl` limits the reading width on desktop. The form stacks controls by default and switches to a row at Tailwind's `sm` breakpoint. Flexbox also aligns the avatar and name and distributes the statistics.

Light and dark utility classes follow the browser's color preference through Tailwind. The input retains a visible ring on focus. The footer has maintainer links. The profile has its own separate dynamic GitHub link, derived from `html_url`.

GitScope has no independent CSS file to load under the project subpath. A failed Tailwind request can leave browser-default styling even when the form still works. Inspect script requests and integrity failures before changing utility classes.

## JavaScript entry points

| Function or binding | Invoked by | Contract |
| --- | --- | --- |
| `searchbtn.form` submit listener | Native submit from click or Enter | Prevent default navigation, validate, disable in-flight submit and recover after completion |
| `getGitHubData(path)` | Endpoint wrappers | Resolve a URL against GitHub, classify HTTP failures and parse JSON |
| `getProfileData(username)` | Submit listener | Encode one username as a path segment and retrieve one public profile |
| `getRepos(username)` | Retained helper | Request a sorted public repository listing if explicitly called. It sits outside the current UI path |
| `decorateProfileData(details)` | Successful profile request | Populate text and vetted URL attributes |
| `trustedUrl(value, hostname)` | Avatar and link rendering | Permit HTTPS with the expected hostname and no credentials or explicit nondefault port |

## Search flow

```mermaid
sequenceDiagram
    actor Visitor
    participant Form
    participant GitHub
    participant Card
    Visitor->>Form: Submit a username
    alt Invalid input
        Form->>Card: Show validation message
    else Accepted input
        Form->>Card: Set busy and show loading
        Form->>GitHub: GET public profile
        alt Successful profile
            GitHub-->>Form: JSON
            Form->>Card: Render text and validated URLs
        else HTTP or transport error
            Form->>Card: Show actionable message
        end
        Form->>Form: Re-enable Search
    end
```

Whitespace is trimmed before checking the username. The pattern accepts letters, digits and single internal hyphens. The length limit is 39. This validation identifies ordinary account names and excludes URLs, `@` prefixes and paths. GitHub remains responsible for resolving the account.

An in-flight submission disables the Search button and checks that disabled state in the event handler. The text field stays editable. The submitted username is captured before the request. A later edit to the field does not change the response already in flight.

## Rendering contract

`decorateProfileData` inserts a constant template and then populates known fields with `textContent`. The template holds the same avatar, name, bio, location, company, statistics and profile-link groupings as the supplied page. External text is always assigned after parsing the template. Profile strings cannot create elements in this path.

| Field | Display | Missing value |
| --- | --- | --- |
| `name` | Card heading | Login, then “GitHub user” |
| `login` | Handle beneath the heading | A response without a string login is rejected by the submit handler |
| `bio` | Plain text paragraph | “No bio available” |
| `location`, `company` | Text rows | “N/A” |
| `public_repos`, `followers`, `following` | Three counters | Em dash, while zero remains zero |
| `avatar_url` | Avatar at `avatars.githubusercontent.com` | Remove image element |
| `html_url` | GitHub human-facing profile | Remove link element |

`rel="noopener noreferrer"` accompanies the profile link's `target="_blank"`. The avatar uses a no-referrer policy. The project uses the logged-in account's public page only if its target matches the expected GitHub host.

## Static asset delivery and browser rendering

The server begins by returning `index.html` when the visitor opens the project root. The browser parses the head, requests the favicon and initializes the Tailwind runtime. It builds the main landmark and the form before evaluating the bottom-of-body application script.

| Stage | Observation | Diagnostic |
| --- | --- | --- |
| Load document | Head metadata and main form appear in the DOM | Compare the served HTML to source |
| Load Tailwind | Utility classes take effect | Inspect the runtime request and SRI |
| Load JavaScript | The form submits without navigation | Check the relative `script.js` request and Console |
| Resolve profile request | HTTP response becomes JSON or a classified failure | Inspect GitHub request status |
| Update the DOM | Card markup and literal text appear | Check the expected field slot and other nodes |
| Resolve avatar request | Image loads when the HTTPS host is permitted | Inspect avatar response or browser blocking |

The DOM template is assembled only when a valid lookup returns successfully. Tailwind's browser runtime needs to recognize the card classes inserted after the document loads. If those classes are absent from the browser's computed styles, diagnose the external runtime before restructuring card elements.

## Component ownership by state

```mermaid
flowchart TD
    A[Document shell] --> B[Main landmark]
    B --> C[Header]
    B --> D[Form]
    B --> E[Live status]
    B --> F[Card]
    B --> G[Footer]
    D --> H[Username input]
    D --> I[Submit control]
    F --> J[Search status or profile]
    J --> K[Avatar and name]
    J --> L[Bio and details]
    J --> M[Counters and link]
```

| State | Form control | Status region | Card |
| --- | --- | --- | --- |
| Initial | Enabled | Empty | Empty shell |
| Validation error | Enabled, input focused | Format or required prompt | Same validation text |
| In flight | Search disabled | Loading announcement | Loading message and busy state |
| Success | Re-enabled | Profile loaded for handle | Avatar, fields, counts and link |
| Failure | Re-enabled | Error announcement | Visible error message |

The search button becomes usable again through `finally`. A visitor can change the field while an earlier request is pending but cannot submit it until the prior request completes. The visible card therefore corresponds to the name captured on submission, even if the field has since changed.

## Work through a source change

Suppose a missing location should appear in a form of words different from “N/A.” Locate the `fields` object in `decorateProfileData`, change only the fallback and add or update a fixture with `location: null`. Check the output in a narrow viewport and update the rendering contract. Inspect actual output before rewording the user guide.

Suppose a deployment path changes. Inspect which URLs are document-relative and which URL values are intended for crawlers. Update canonical, sitemap, social metadata and validation constants together. Serve the artifact under the new base path and verify JS and logo requests in the Network panel. Requests to GitHub's API should keep using the fixed origin.

## Change boundaries

If a card selector changes, update its matching template slot and browser assertion together. Keep the payload-to-text boundary intact. If a URL host changes, inspect a genuine response and add a deliberate host rule with a corresponding test.

| Proposed edit | Check first |
| --- | --- |
| Reword status | Screen reader announcement and visible card text |
| Change breakpoints | Screenshots and horizontal width at 320, 375, 425, 768, 1024, 1440 and 1920 |
| Add profile data | Verify the endpoint field and null behavior |
| Change avatar/link behavior | Browser resource URL and HTTPS hostname boundary |
| Change asset paths | Local root and project Pages path |
| Change API client | Valid profile, absent account, network failure and rate-limit responses |

See [GitHub API](github-api.md), [testing](testing.md), [accessibility](../ACCESSIBILITY.md) and [deployment](deployment.md).
