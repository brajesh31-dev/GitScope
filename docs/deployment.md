# Deployment and releases

GitHub Actions uploads an explicit static site directory to GitHub Pages. A second workflow publishes release archives for a verified semantic tag. The application remains the same HTML and JavaScript used locally.

- [Pages configuration](#pages-configuration)
- [Deploy and verify](#deploy-and-verify)
- [Release gates](#release-gates)
- [Workflow responsibilities](#workflow-responsibilities)
- [Recovery](#recovery)

## Pages configuration

Use **Settings → Pages → Build and deployment → Source → GitHub Actions**. The website is a project site at `https://brajesh31-dev.github.io/GitScope/`. App-owned assets use relative paths so the browser stays under `/GitScope/`.

Run `npm run build` to assemble `_pages/`. The build uses the allowlist in [scripts/site.mjs](../scripts/site.mjs). Site sources and SEO files go into the directory. Documentation, test fixtures, workflows, project credentials and local backups stay outside the deployment artifact.

## Deploy and verify

```mermaid
flowchart LR
    A[Push app changes to main] --> B[Validate and stage site files]
    B --> C[Upload Pages artifact]
    C --> D[Deploy to github-pages environment]
    D --> E[Compare served assets to commit]
    E --> F[Browser smoke test]
```

1. Push a validated commit to `main` or dispatch the workflow manually.
2. Confirm the build, deploy and verification jobs succeed on that SHA.
3. Open the project URL and search for a public account.
4. Check the Console for missing assets, version integrity failures or JavaScript errors.
5. Run the Pages verification command from the same source revision.

```sh
node scripts/check-public.mjs pages
```

The workflow compares the live HTML, script, sitemap, logo and social image to source bytes. Delayed propagation is retried within a bounded loop.

## Release gates

```mermaid
flowchart TD
    A[Candidate commit on main] --> B[CI passes]
    A --> C[Pages deploy and byte checks pass]
    B --> D[Create and push semantic tag]
    C --> D
    D --> E[Dispatch Release with tag]
    E --> F[Build source and site archives]
    F --> G[Verify SHA-256 and publish]
    G --> H[Dispatch CDN verification]
```

1. Write a changelog entry for the release.
2. Verify CI, CodeQL and Pages passed for the exact candidate commit.
3. Create and push the semantic tag. Use MAJOR for incompatible public behavior changes, MINOR for backward-compatible feature additions and PATCH for backward-compatible corrections.
4. Dispatch **Release** on `main` with the exact tag.
5. Confirm the workflow verified tag membership in `main`, checked all workflow gates and packaged the tagged source.
6. Verify `SHA256SUMS` against the source ZIP, source TAR.GZ and website ZIP.
7. Dispatch **CDN check** against the tag. A release created with Actions' built-in token does not automatically trigger a new workflow.
8. Compare the published release tag SHA with `git rev-parse '<tag>^{commit}'` and retain the run URLs.

The package step uploads a verified source archive in each format and a deployment-ready website ZIP. A published version remains immutable in this project's maintenance policy. Publish a new patch for corrections that alter previously released assets.

## Workflow responsibilities

| Workflow | Triggers | Permissions in use | Evidence |
| --- | --- | --- | --- |
| [CI](../.github/workflows/ci.yml) | Main, PR, manual | Read | Browser, API, dependency, docs and build results |
| [CodeQL](../.github/workflows/codeql.yml) | Runtime or script changes, manual | Upload security results | Scan result at commit SHA |
| [Deploy Pages](../.github/workflows/deploy-pages.yml) | Site paths, manual | Pages and OIDC in deploy job | Pages environment and served byte check |
| [Release](../.github/workflows/release.yml) | Manual, existing tag | Contents write, Actions read | Release and checksummed artifacts |
| [CDN check](../.github/workflows/cdn-check.yml) | Publication event or manual | Contents read | HTTP, MIME and byte comparison |
| [Update README](../.github/workflows/readme-update.yml) | Twice daily and manual | Contents write, Actions read | Genuine latest status block |

The README runs at `03:30 UTC` and `15:30 UTC`, corresponding to 09:00 and 21:00 IST. It updates one marked block only if values differ. Automation commits from the built-in token avoid recursive push-trigger runs. A status-only commit may follow the tested source revision, so compare the file tree and recorded source SHA when interpreting status.

## Interpret status and attest artifacts

The workflow list alone cannot identify which revision is served. Start with the commit given by the workflow run or supplied tag. Verify deployment and release using distinct checks:

| Check | Starting point | Evidence to retain |
| --- | --- | --- |
| CI | Candidate `main` commit | Successful CI run and its head SHA |
| Deploy | Same source | Pages environment URL, verify job and HTTP comparison |
| Tag | Candidate commit | Git tag peeled to a commit SHA |
| Release | Tag and workflow | Release link, check gate output, archive names and checksums |
| CDN | Public tag | Four successful exact byte comparisons |
| README | Latest API status | Bot workflow and snapshot links |

A README-only status update can move `main` after the release. The publication and CDN evidence still refer to the released source commit. To compare the revisions, inspect `git diff --stat v1.0.1..main` and classify the changes.

### Recover a rejected release job

1. Inspect the tag with `git rev-parse 'v1.0.1^{commit}'`.
2. Find CI, CodeQL and Pages runs for that SHA. Verify they finished successfully.
3. Check the public site is serving that same source using the Pages byte probe.
4. Verify the release version was not already published.
5. Rerun the workflow only when the missing condition is corrected.

Use the release workflow on an existing tag reachable from `main`. A later source change should not be applied by moving the tag. Use a fresh pre-publication candidate or a patch after publication.

## Recovery

| Failure | Diagnose | Recovery |
| --- | --- | --- |
| Workflow absent | Check branch and file name | Push the workflow to the default branch |
| Deploy fails before upload | Read validation or build output | Fix source or artifact paths and rerun |
| Deploy rejects environment | Review Pages source and environment policy | Enable Actions publishing and align allowed branch |
| Verification reports wrong bytes | Check deployed SHA and CDN propagation | Recheck after propagation, then redeploy if stale |
| Release rejects missing run | Read tag SHA and both histories | Dispatch missing gate at the candidate source, then release |
| CDN returns stale bytes | Compare ref, path and asset content | Verify tag and retry propagation, keeping public tags immutable |

[GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [CDN](cdn.md)

When changing a pinned action, use the [workflow maintenance checks](workflow-maintenance.md) and reverify only the gates that changed.
