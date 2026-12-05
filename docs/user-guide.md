# User guide

GitScope shows the public profile that matches a GitHub username. A lookup starts when you submit the form. Use the link in the returned card to continue on GitHub.

## Find a profile

1. Open the locally served site using the steps in [Installation](../INSTALLATION.md). The intended web address is recorded in [Deployment](deployment.md).
2. Enter a username, such as `octocat`.
3. Press **Search** or **Enter**.
4. Wait for the loading state to clear.
5. Read the profile details in the card.
6. Select **View Full Profile** to open the GitHub page in a new tab.

| Input example | Result |
| --- | --- |
| `octocat` | Looks up the account by handle |
| ` octocat ` | Surrounding spaces are removed before lookup |
| `@octocat` | Validation requests a plain username |
| `https://github.com/octocat` | Validation requests a plain username |
| Blank | Focus returns to the field with a prompt |

## Read the profile card

The card shows the account name, handle, avatar, bio, location, company and counts where available. GitHub account holders choose what to publish in text fields. A missing bio or company is common. A zero repository count represents a count of zero. The app displays counts and links to the profile for individual repository and follower details.

## Diagnose a message

A missing-account message usually calls for checking spelling or asking for the current handle. A limit message calls for waiting. A network message can reflect a blocked GitHub domain or offline browser. See [Troubleshooting](../TROUBLESHOOTING.md).

## Keyboard and smaller screens

Tab first to the input and submit with Enter when it is focused. Search and the profile link also work with standard keyboard navigation. On narrow displays the Search button moves below the field. The visit is covered in [Privacy](../PRIVACY.md) and the expected keyboard behavior is documented in [Accessibility](../ACCESSIBILITY.md).
