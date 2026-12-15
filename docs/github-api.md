# GitHub REST API integration

GitScope fetches public account information directly from GitHub. It uses a username, one active request at a time and two endpoint helpers. Only the profile helper is called from the search form.

- [Endpoints](#endpoints)
- [Request lifecycle](#request-lifecycle)
- [Response fields](#response-fields)
- [Errors and rate limits](#errors-and-rate-limits)
- [Authentication and data handling](#authentication-and-data-handling)
- [Verification](#verification)

## Endpoints

| Method and path | Helper | Runtime behavior |
| --- | --- | --- |
| `GET /users/{username}` | `getProfileData` | Runs on valid form submission |
| `GET /users/{username}/repos?sort=updated` | `getRepos` | Retained helper for the public repository endpoint |

The card shows the public-repository count from the profile endpoint. A repository count and a repository listing represent different API operations. The UI does not request a repository page or traverse pagination links.

## Request lifecycle

1. Read the input on submission and trim whitespace.
2. Check its length and account-name pattern.
3. Capture the validated name and disable the button.
4. Encode the name with `encodeURIComponent` and build the URL against `https://api.github.com`.
5. Send a GET with `Accept: application/vnd.github+json`.
6. Inspect status before attempting JSON parsing.
7. Require a string login and render the profile.
8. Cancel a stalled request after 10 seconds, including an incomplete response body. In every outcome the form clears its busy state and enables Search again.

```mermaid
flowchart TD
    A[Valid form submit] --> B[GET users endpoint]
    B --> C{HTTP result}
    C -->|OK| D[Parse JSON]
    C -->|404| E[User missing]
    C -->|429 or identified limit| F[Rate-limit message]
    C -->|Other status| G[GitHub request failure]
    D --> H{Login string present}
    H -->|Yes| I[Render card]
    H -->|No| J[Incomplete response]
    B -->|Fetch rejection| K[Connection message]
```

## Response fields

A minimal illustrative response is:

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

The counts in this example illustrate zero handling. Inspect a live response for current values. A profile can include API URLs such as `url`. The visitor-facing link uses the HTML URL. A legitimate zero is preserved by nullish coalescing.

## Errors and rate limits

| Signal | Card behavior | Verification |
| --- | --- | --- |
| Input empty or malformed | Inline text and focus back to input | No request should appear in Network |
| 404 | “GitHub user not found.” | Inspect requested handle and HTTP status |
| 429 | Request limit message | Inspect response and rate-limit headers if available |
| 403 with remaining 0 or Retry-After | Request limit message | Check the reset or retry header |
| Request still incomplete after 10 seconds | Timeout message; Search becomes available again | This is distinct from an HTTP limit response; no automatic retry |
| Other non-success HTTP status | Generic GitHub error | Inspect the status in DevTools |
| Failed fetch or malformed JSON | Connection and retry prompt | Compare direct API access and network conditions |
| Successful JSON without login | Incomplete profile message | Check response shape and proxy interference |

Unauthenticated requests generally have a primary ceiling of 60 per hour per originating IP under GitHub's public API policy. Shared egress can affect several users. A separate secondary limit can also apply. Browser-visible response headers depend on CORS. If GitHub exposes the values, `x-ratelimit-remaining` denotes the current primary allocation and `x-ratelimit-reset` is an epoch timestamp. Honor any `retry-after` value. GitScope makes no automatic retries. When a limit message appears, wait for GitHub's reset or retry window rather than submitting repeatedly. A timeout instead means the browser did not finish reading a response before the local deadline; retry once after checking your connection. If GitHub supplies neither status nor exposed headers, do not infer your quota from that timeout. [GitHub REST API limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

## Inspect a request and its headers

Open the browser Network panel and submit `octocat` once. Filter the requests by `api.github.com`. The profile request and the avatar request should remain distinguishable by host and resource type.

| What you inspect | Interpretation |
| --- | --- |
| GET with `/users/octocat` | The expected public lookup |
| `200` with valid JSON | Candidate for rendering |
| `404` | The requested handle did not resolve in the public API |
| `403` and remaining zero | A primary allocation was exhausted |
| `429` | The client is currently rate limited |
| Response missing browser-readable rate headers | Browser CORS exposure or intermediary behavior |
| `html_url` versus `url` | Visitor web page versus REST resource |

GitHub can reject a request before any usable response body is received. GitScope classifies the HTTP status before reading successful JSON. It does not echo a GitHub error body into the document.

If the browser receives a JSON document with a login and missing optional fields, the app fills the fields independently. This preserves the portions of a valid profile that are available.

## Distinguish account and repository operations

The account request retrieves a single profile document. The repository helper targets a collection. GitHub collection endpoints can include pagination headers even though the current interface never traverses them.

| Question | Source |
| --- | --- |
| How many public repositories does this account show? | `public_repos` in the profile JSON |
| Which public repos were recently updated? | The repository endpoint with `sort=updated`, outside active UI |
| Where can the visitor browse repositories? | The GitHub profile link in the card |
| Which profile field should link to the website? | `html_url` |
| Why are a count and a returned list different? | A list may be paginated and represents a separate request |

For a future repository-list change, check the existing helper, revisit GitHub pagination, bound the number of requests and define loading/error behavior before wiring the collection into the interface.

## Authentication and data handling

The site runs unauthenticated. There is no account session to establish before visiting the form. The browser contacts GitHub directly and any submitted account lookup is visible to GitHub. A personal access token cannot be kept private in deployed JavaScript. The GitHub Actions token is reserved for workflow API calls and Git operations. See [privacy](../PRIVACY.md) and [security](../SECURITY.md).

## Verification

```sh
curl -i -H 'Accept: application/vnd.github+json' https://api.github.com/users/octocat
node scripts/check-public.mjs api
```

The health command checks the response status, login, profile host and presence of a numeric remaining header. Browser tests use mocked responses to exercise behavior without consuming GitHub API quota. Keep interactive live probes infrequent and avoid sending credentials with diagnostic output.

[Get a user](https://docs.github.com/en/rest/users/users#get-a-user) · [List repositories for a user](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user) · [Source guide](architecture.md)
