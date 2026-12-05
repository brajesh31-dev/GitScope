# Support

First identify whether the issue occurs in the browser, the upstream REST API or a repository workflow. This helps keep reports actionable and lowers the number of repeat API requests.

## Choose a channel

| Issue | Where to report | Include |
| --- | --- | --- |
| Form or card behavior | Bug issue template | Browser, account fixture, steps and visible result |
| Rate limit or request error | API issue template | Status, request host and error text without credentials |
| Keyboard or visual access | Accessibility template | Width, zoom, theme and assistive technology |
| Docs error | Documentation template | File, heading, affected command or broken link |
| Pages or CDN | Deployment or CDN template | Commit or tag, exact URL and workflow result |
| Sensitive issue | [Security](SECURITY.md) | Private proof and scope |

## Example report

“On the Pages URL using Chromium at 375px, entering a known public username displays the loading text but returns ‘GitHub could not complete the request.’ DevTools shows 502 for the GitHub REST request. The same input succeeds on a different network.”

Do not attach Wi-Fi credentials, cookies, authorization headers or raw logs containing private details. Use the [troubleshooting guide](TROUBLESHOOTING.md) and [user guide](docs/user-guide.md) before filing. For installation issues, include Node and npm versions and the exact command. Use [GitHub Issues](https://github.com/brajesh31-dev/GitScope/issues) or [maintainer contact](MAINTAINERS.md) as appropriate.
