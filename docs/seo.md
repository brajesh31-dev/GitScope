# Search discovery and metadata

GitScope has one indexable page. The page itself contains the heading, functionality description and maintainer information before JavaScript runs. The browser fills the profile card after a visitor submits a username.

- [Page identity](#page-identity)
- [Local validation](#local-validation)
- [Google Search Console](#google-search-console)
- [Bing Webmaster Tools](#bing-webmaster-tools)
- [Troubleshooting](#troubleshooting)

## Page identity

| Signal | Value or rule |
| --- | --- |
| Canonical | `https://brajesh31-dev.github.io/GitScope/` |
| Sitemap | Project `sitemap.xml` with one canonical HTTPS entry |
| Browser title | GitScope, GitHub user finder and profile explorer |
| Author | Brajesh Kumar |
| Social | Open Graph and X summary large image metadata with PNG |
| Structured data | `Person`, `WebSite` and `SoftwareApplication` |
| Previous alias | `alternateName` includes `brajesh31` and `brajesh31-dev` |
| Social identity | Public profiles cited in [Maintainers](../MAINTAINERS.md) |

The canonical uses case-sensitive `/GitScope/` with the trailing slash. Social metadata uses an absolute project URL so crawlers can find the image. The sitemap only lists the project landing page. Profile search results do not have public routes under GitScope.

A robots file at `/GitScope/robots.txt` documents intended behavior. Crawlers look for robots rules at the origin root, `https://brajesh31-dev.github.io/robots.txt`. Control of the project path alone does not grant control of the origin-root robots file. Submit the project sitemap directly.

## Local validation

1. Run `npm run validate`.
2. View the raw HTML and confirm the canonical, OG URL and sitemap use the same base path.
3. Inspect the JSON-LD and ensure person links refer to the maintainer.
4. Fetch the social image from the live URL after deploy. Confirm its PNG mime type and meaningful visible text.
5. Run the Pages byte check against the deployed revision.
6. Use the Schema Markup Validator on the live page to inspect the graph. Rich-result qualification is a separate concern.

## Google Search Console

1. Sign in with an account authorized to manage the property.
2. Open [Google Search Console](https://search.google.com/search-console/) and add a **URL prefix** property with the full live project URL including `/GitScope/`.
3. Select a verification method applicable to the project path. For a meta-tag method, add the real generated tag to the head. For file verification, add the provider file to the deployment allowlist and confirm it is publicly accessible at the expected path. Use credentials and verification values supplied by the provider.
4. Deploy the verification change and check the site responds before selecting **Verify**.
5. In **Sitemaps**, submit `sitemap.xml` for the property and inspect the submitted sitemap URL.
6. Use **URL Inspection** on the canonical page and review accessibility and canonical signals.
7. Record indexing and coverage only from provider data. A successful submission confirms receipt of the sitemap.

[Google sitemap documentation](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## Bing Webmaster Tools

1. Sign in to [Bing Webmaster Tools](https://www.bing.com/webmasters/).
2. Add the project URL using the supported property options, or import the verified property from Search Console if appropriate.
3. Verify ownership with the provider's current supported method. Deploy an actual verification file or tag if selected.
4. Submit the canonical sitemap URL in **Sitemaps**.
5. Use the URL inspection tools, check discovery and review any crawl errors.
6. Recheck after changing the Pages URL, host configuration or canonical tag.

[Bing site verification](https://www.bing.com/webmasters/help/how-to-add-and-verify-a-site-12184f8b)

## Troubleshooting

| Observation | Check |
| --- | --- |
| Provider cannot reach project | Pages workflow and public HTTP status |
| Sitemap accepted but page unindexed | Canonical, discovery status and provider inspection |
| Preview graphic missing | Absolute image URL, HTTP type and live bytes |
| Search alias metadata inaccurate | Compare with [Maintainers](../MAINTAINERS.md) and check JSON-LD |
| Project robots file appears ignored | Origin-root robots scope and direct sitemap submission |

See [Deployment](deployment.md) and the [actual website head](../index.html).
