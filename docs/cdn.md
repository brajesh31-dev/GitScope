# jsDelivr asset distribution

GitScope keeps its runtime asset references relative on the hosted site. jsDelivr is a separate distribution route for eligible files stored in a public release tag.

## Asset paths

| File | Media type | Consumer |
| --- | --- | --- |
| `script.js` | JavaScript | GitScope markup with the same expected selectors |
| `assets/logo.svg` | SVG | Favicon or project mark |
| `assets/banner.svg` | SVG | Project artwork |
| `assets/social.png` | PNG | Social preview compatible with PNG consumers |

Version-pinned examples for `v1.0.0`:

```html
<link rel="icon" type="image/svg+xml"
      href="https://cdn.jsdelivr.net/gh/brajesh31-dev/GitScope@v1.0.0/assets/logo.svg">
<script src="https://cdn.jsdelivr.net/gh/brajesh31-dev/GitScope@v1.0.0/script.js" defer></script>
```

The script expects the GitScope form, status and profile card DOM from the matching release. Use the site ZIP to preserve this contract. The browser package supplying Tailwind styles is loaded from a distinct npm CDN path pinned in the HTML. GitScope has no standalone CSS file to distribute from a GitHub release.

```mermaid
flowchart LR
    A[Immutable GitHub tag] --> B[jsDelivr GitHub asset path]
    B --> C[Asset response]
    A --> D[Local tagged file]
    C --> E[Compare MIME and bytes]
    D --> E
```

## Verification

Check out the released source and run:

```sh
node scripts/check-public.mjs cdn v1.0.0
```

The script compares content type and exact response bytes for the four listed paths. Check the workflow log for the tag used. A newly published tag can take time to resolve across caches.

## Caching and fallbacks

Pin a semantic tag in consumer markup. Keep the tag stable to keep URL-to-content mapping stable. If a patch changes the file, update the referencing pages to a new tag. If a CDN URL is unavailable, use the same file from the verified release ZIP or a local relative URL. Verify downloaded archive hashes first. A browser consumer can use Subresource Integrity for compatible static scripts after deriving the digest from the tagged file bytes.

GitHub profile requests still go to `api.github.com`. CDN asset delivery and REST API availability are separate checks. [jsDelivr GitHub usage](https://www.jsdelivr.com/?docs=gh) · [Deployment and releases](deployment.md)
