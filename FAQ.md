# GitScope FAQ

## What can I search?

Enter a known public GitHub account username. The UI displays the avatar, name, handle, bio, optional location/company and public account counts.

## Can I open a repository?

The profile card shows the public repo count. Use **View Full Profile** to explore the account’s repository list on GitHub. A repository-fetch helper remains in the source and is outside the current UI path.

## Why does a lookup show N/A?

GitHub account holders can leave display fields empty. GitScope shows a fallback label when location or company is missing. If the account name is absent, the login becomes the display heading.

## Does it require a GitHub account?

The application uses the public unauthenticated REST endpoint. Shared public API limits can affect searches. See [API limits](docs/github-api.md#errors-and-rate-limits).

## Why is the site plain on my network?

The Tailwind stylesheet utilities are compiled by the browser runtime served via jsDelivr. Confirm the browser can load that external script with a valid integrity match.

## Does the search store history?

GitScope adds no persistent browser storage or server-side account store. Hosting and network services handle their own request records. See [Privacy](PRIVACY.md).

## What is the difference between Pages and CDN?

Pages serves the static website. The pinned GitHub CDN path delivers individual release files such as the logo and script. See [CDN](CDN.md).

## How do I confirm a published revision?

Compare the release tag and workflow SHAs to the source, then run the byte checks described in [Deployment](docs/deployment.md).
