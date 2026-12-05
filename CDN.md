# CDN quick reference

Use the [CDN integration guide](docs/cdn.md) to choose a compatible file and preserve its version and integrity. The hosted GitScope page uses relative asset paths. Public consumers can use tagged files from jsDelivr.

| Need | Action |
| --- | --- |
| Use the entire app | Download and verify the site ZIP from the [release list](https://github.com/brajesh31-dev/GitScope/releases) |
| Display the project icon | Pin the tag and use `assets/logo.svg` |
| Embed the source script | Use the matching release markup and pin `script.js` |
| Diagnose stale assets | Compare MIME type and bytes using the verification script |
| Fall back without jsDelivr | Ship the matching file locally from the release archive |

For example, the v1.0.1 icon URL is `https://cdn.jsdelivr.net/gh/brajesh31-dev/GitScope@v1.0.1/assets/logo.svg`. Use the tag-specific test before citing verification.

```sh
node scripts/check-public.mjs cdn v1.0.1
```

See [CDN verification and caching](docs/cdn.md#verification), [release gates](docs/deployment.md#release-gates) and [security](SECURITY.md).
