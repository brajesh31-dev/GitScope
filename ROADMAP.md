# Roadmap

The current scope is known-username lookup and a compact public profile card. Future work should address an observed limitation and preserve the simple deployment model.

| Candidate | Motivation | Acceptance evidence |
| --- | --- | --- |
| Broader browser verification | Current automation targets Chromium | Successful Firefox and WebKit form, styling and error checks |
| Assistive-technology review | Automated coverage is selective | Document keyboard and screen-reader results at common sizes |
| Long field wrapping | Profile data can contain unusually long unbroken strings | Narrow layout stays readable with a dedicated fixture |
| Host alternative for styling | The inherited styling depends on a remote runtime | Demonstrate the same layout and data behavior under the alternate setup |
| Release observability | Need quick verification after a correction | Walk the tag, deploy run, artifacts and CDN content without time-dependent claims |

See [testing](docs/testing.md) and [contributing](CONTRIBUTING.md) before proposing a change.
