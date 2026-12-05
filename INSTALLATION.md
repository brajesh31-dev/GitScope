# Installation

GitScope runs as a static HTML and JavaScript site. Node is used for repository checks and the optional local HTTP server. The browser still needs access to the Tailwind CDN and the GitHub API for the normal interactive experience.

- [Prerequisites](#prerequisites)
- [Get the source](#get-the-source)
- [Serve and verify](#serve-and-verify)
- [Run the test tooling](#run-the-test-tooling)
- [Troubleshoot setup](#troubleshoot-setup)

## Prerequisites

| Task | Requirements |
| --- | --- |
| Use the site | Current browser, HTTPS access to GitHub and jsDelivr |
| Serve source | Git and Node 24, or a static server such as Python 3 |
| Run CI locally | Node 24, npm and Chromium for Playwright |
| Deploy | Write access to target repository and a Pages environment |

## Get the source

```sh
git clone https://github.com/brajesh31-dev/GitScope.git
cd GitScope
```

For an immutable published version, download the website ZIP from [Releases](https://github.com/brajesh31-dev/GitScope/releases). Check its SHA-256 against `SHA256SUMS` from the same release. Extract it into an empty directory. The site archive contains the files under the deployment root.

## Serve and verify

With Node, from the repository root:

```sh
npm start
```

Open [localhost:8080](http://127.0.0.1:8080/) and search for `octocat`. The profile should show a handle, profile link and public statistics when GitHub responds. Use a second lookup with a blank input to confirm that validation appears without navigation.

With Python on Windows:

```powershell
py -m http.server 8080 --bind 127.0.0.1
```

With Python on macOS or Linux:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Use a trusted local directory. A generic server exposes files beneath its current directory. For release checks, serve the extracted site or the `_pages` build directory rather than the whole repository.

## Run the test tooling

```sh
npm ci
npx playwright install chromium
npm run validate
npm test
npm run build
```

Linux runners may need `npx playwright install --with-deps chromium`. Alternatively set `GITSCOPE_CHROME` to a compatible locally installed Chrome executable. Runtime browser files load without a dependency installation.

## Troubleshoot setup

| Symptom | Check | Recovery |
| --- | --- | --- |
| npm command blocked in PowerShell | Shell execution policy targets the npm script shim | Use `npm.cmd` and `npx.cmd` on Windows |
| Port already in use | Another server owns port 8080 | Stop the local process you started or run the Python server on another port |
| HTML renders with default styles | Tailwind request was blocked or failed integrity verification | Inspect the Console and Network panels |
| API request fails | Browser DNS, REST status, VPN, CORS or shared rate limit | Test the [public endpoint](docs/github-api.md#verification) once |
| Browser launch fails in tests | Chromium binary or system libraries are missing | Install Playwright Chromium and matching dependencies |
| Logo missing on hosting | Relative path and exact capitalization | Check `assets/logo.svg` inside the site directory |
| Frontend requests a credential | Unexpected change to app or proxy | Stop and review [Security](SECURITY.md) |

See [Deployment](docs/deployment.md) for the Pages artifact and [Testing](docs/testing.md) for verification scope.
