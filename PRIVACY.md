# Privacy

GitScope looks up public GitHub profiles in the visitor’s browser. When a visitor submits a valid username, the browser sends it to GitHub in the URL path. The project has no database, sign-in or account setting.

## Network requests

| Destination | Purpose | Information available to the service |
| --- | --- | --- |
| GitHub Pages | Load the HTML, script and static assets | Normal HTTP connection and request data |
| jsDelivr | Load the pinned Tailwind browser runtime | Normal HTTP connection and request data |
| GitHub REST API | Get the requested public account | The handle and ordinary web request metadata |
| GitHub avatar service | Load the profile image when supplied | Avatar URL and request metadata; the app sets no-referrer |
| GitHub or maintainer site | Follow a link selected by the visitor | The destination service handles that visit under its own terms |

Static hosts, CDNs and API services handle their own request logs and retention. GitScope does not control those policies.

## Browser data

The input and rendered card exist in the current document. The app writes no cookies, `localStorage`, `sessionStorage` or IndexedDB data and adds no telemetry or analytics. Browser infrastructure can independently maintain history, caches and form data according to visitor settings.

## Reporting an issue

Share a public test handle or synthetic fixture. Strip unnecessary IP addresses, authorization headers, cookies and identifiers from screenshots and HAR files. Review [Security](SECURITY.md) before reporting sensitive information. [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
