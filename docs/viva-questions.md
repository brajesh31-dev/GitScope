# Viva questions and answers

Use these prompts to explain GitScope from user interaction through release verification. Demonstrate claims with the source, a browser session or a workflow run.

## Fundamentals

| Question | Answer |
| --- | --- |
| What does GitScope do? | Looks up a known public GitHub handle and renders account details and public counters. |
| Which technologies run the app? | HTML, Tailwind CSS browser runtime and vanilla JavaScript. |
| What is a semantic heading? | An HTML heading used for the document outline. GitScope's page title is h1 and the account name is h2. |
| What does a REST resource look like here? | The public account represented by the resource at `/users/{username}`. |
| Why use GET? | The action retrieves public information without modifying the account. |
| What is JSON? | A text representation of structured values parsed by `response.json()`. |
| How do mobile and desktop differ? | Form controls stack on small screens and sit in a row from Tailwind's small breakpoint. |
| What is a canonical URL? | The preferred page identity recorded in the document head and echoed by the sitemap. |

## Implementation

| Question | Answer |
| --- | --- |
| Why listen for submit? | Pointer and keyboard activation share the native form event. |
| Why prevent the default? | Otherwise the form can navigate and interrupt the same-document request. |
| Why trim the string? | Pasted surrounding whitespace should not change the lookup. |
| Why validate and encode? | Validation improves feedback and encoding keeps the username in one URL segment. |
| What does `fetch` do on 404? | It normally resolves with a Response, so the code checks status and `ok`. |
| How does `await` affect the page? | It defers continuation of the handler until the promise settles while the page remains responsive. |
| How is a successful request announced? | The script changes the text in a polite status region and clears the busy state in `finally`. |
| Where do repository counts come from? | The `public_repos` field of the user payload. |
| Which repository endpoint exists in source? | `getRepos` can request `/users/{username}/repos?sort=updated`; the search handler never calls it. |
| Why use `html_url`? | It links to a human-facing GitHub profile. |
| Why use nullish coalescing for counts? | It preserves zero and substitutes a fallback only for null or undefined. |

## Security and reliability

| Question | Answer |
| --- | --- |
| How are profile strings rendered safely? | The template is constant and each incoming value is assigned as text. |
| Why check link host and scheme? | It limits navigation and image loading to the intended HTTPS destinations. |
| Why avoid a browser token? | Static assets are delivered to visitors, who can inspect their contents. |
| What is SRI? | A browser check that compares fetched script bytes against the configured digest. |
| How does rate limiting appear? | 429 or an identified 403 triggers a limit message and leaves retries to the visitor. |
| How are duplicate requests reduced? | The button and handler gate submission until the current request settles. |
| Why mock GitHub in browser tests? | Stable responses allow reproducible success, error and null cases without exhausting API quota. |
| How do you test the real integration? | The live probe and a limited manual profile search exercise GitHub separately. |
| What remains after axe passes? | Manual keyboard, screen-reader, zoom, dark mode and browser checks. |

## Delivery and ownership

| Question | Answer |
| --- | --- |
| What does Pages publish? | An explicit allowlist of static files staged into `_pages/`. |
| Why keep asset URLs relative? | The Pages project is under the repository subpath. |
| What makes an action pin immutable? | A full Git commit SHA identifies the action code. |
| How do you verify a release? | Check tag SHA, successful gates, file hashes and published asset contents. |
| Why use a pinned CDN URL? | Consumers get the asset path for a specific release version. |
| How do GitHub API and jsDelivr differ? | The API serves public data while jsDelivr distributes static files. |
| How do you keep README automation meaningful? | Replace one marked block only when recorded values change. |
| How can you show your contribution accurately? | Compare original file hashes and behavior, then identify the dated enhancements and separate infrastructure. |

## Practical defense

Show a normal lookup, point to the request status, trigger a validation message, then explain where a missing company goes in the card. Open the [architecture](architecture.md) and [deployment](deployment.md) diagrams and distinguish the runtime flow from the publication flow.
