# Troubleshooting GitScope

Start with the first place where expected behavior diverges. Confirm the app loads before inspecting a search, and verify the exact deployed commit or release tag before comparing remote files.

## Search and browser

| Symptom | Check | Recovery |
| --- | --- | --- |
| Empty username message | The field has no text after trimming | Type a plain public GitHub handle |
| Invalid input | Length, punctuation, internal hyphens or pasted URL | Extract the account name and try once |
| User not found | Requested `/users/{username}` and status | Check spelling and whether the alias changed |
| Public profile appears sparse | API fields such as bio and location are null | Open the account on GitHub for context |
| Request limit | GitHub response code and reset/retry headers | Wait for the window to reset |
| Network failure | API blocked by network policy or connectivity | Restore access to `api.github.com` and retry |
| Layout looks unstyled | Tailwind script and integrity in Console | Verify the pinned asset and CDN access |
| Avatar missing | Network and expected avatar hostname | Check public response URL and browser policy |

## Site and release

| Symptom | Check | Recovery |
| --- | --- | --- |
| Local document missing | Local server URL and starting directory | Start the server from the repo or extracted site archive |
| Pages returns 404 | Project path, Pages source and deploy status | Use the repository URL under `/GitScope/` and rerun the affected deploy |
| Script or logo is missing | Relative path and capitalization | Compare the release package with the staging allowlist |
| CDN bytes differ | Exact tag, URL, MIME and local source revision | Verify the released tag and retry bounded propagation checks |
| Release rejected | CI and deploy successes for the tag commit | Run the missing gate on that source, then rerun release |
| README status skips commit | Status block compared unchanged | Confirm workflow logs for successful no-op |
| Mermaid render fails | Chrome path and diagram parser output | Set the executable, check fence syntax and rerun diagrams |

Useful commands:

```sh
node scripts/check-public.mjs api
node scripts/check-public.mjs pages
node scripts/check-public.mjs cdn v1.0.0
git status --short --branch
```

For complete procedures consult [Installation](INSTALLATION.md), [API](docs/github-api.md), [Pages and releases](docs/deployment.md), [CDN](docs/cdn.md) and [Support](SUPPORT.md).
