# GitHub workflow maintenance

Review workflow updates as changes to the tools that build and deliver GitScope, not as proof of changes to the live UI. The source stays static; a Pages check and a release check answer different questions.

| What changed | Verify at the exact revision | What not to trigger casually |
| --- | --- | --- |
| Checkout or Node setup pin | CI on a branch with the full source and expected Node version; static build and package lock checks | Readme workflow commits unrelated to the proposed change |
| Pages upload or deploy pin | Build, upload, deploy and the post-deploy asset comparison on the same main commit | Release or a new tag merely to prove Pages |
| CodeQL pin | Keep initialization and analysis on the same upstream Action revision, then require the scan to finish | Broader token permissions for a patch update |
| Release or CDN workflow pin | Validate workflow syntax and documented invocation. CDN can verify an existing tag without replacing it. | Manual release dispatch if no new release was authorized |

```mermaid
flowchart LR
    PR["Workflow update or dependency proposal"] --> A["Review exact pin and permissions"]
    A --> V["CI and relevant scanner checks"]
    V --> P["Verify Pages artifact and served bytes"]
    P --> M["Confirm main"]
    Tag["Existing authorized release tag"] --> R["Separate release/CDN evidence"]
```

Keep the current SHA, the successful Actions run and the public URL in the same note. Do not infer that a security scan passes because a deployment did, or that a Pages build changes a versioned ZIP. If a grouped proposal is applied in tested commits, confirm the same revisions are present and close only superseded proposals. If an uptime check fails because GitHub limits public API requests, do not loop requests or add a shipped token. Use mocked browser cases for error-path coverage and report the distinction.

See [Deployment](deployment.md), [Testing](testing.md) and [GitHub API](github-api.md) for the site-specific behavior.
