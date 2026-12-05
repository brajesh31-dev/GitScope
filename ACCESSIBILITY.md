# Accessibility

GitScope is a single-form interface with a status region and a result card. The goal is for a visitor to submit an account, understand loading and errors and open the returned profile with keyboard or assistive technology.

- [Design](#design)
- [Manual check](#manual-check)
- [Automated coverage](#automated-coverage)
- [Reporting](#reporting)

## Design

| Element | Accessibility behavior |
| --- | --- |
| `main` | Gives the page a primary landmark |
| Project title and profile name | Ordered `h1` and `h2` headings |
| Username field | Explicit accessible name, visible placeholder and visible keyboard focus |
| Search button | Native submit button, temporarily disabled during the request |
| Status region | Polite announcement for loading, success or failure |
| Card | `aria-busy` during updates |
| Avatar | Meaningful alt when a permitted image is present |
| Profile link | Descriptive visible label and normal keyboard activation |
| Footer | Underlined, distinguishable profile, portfolio and license links |

The form stacks on narrow viewports. The card retains readable row labels and wraps long ordinary text. The color scheme responds to the system preference, with specific dark colors for text and statistics. The page uses brief utility transitions in the inherited design. Check system reduced-motion settings when changing them.

## Manual check

1. Tab to the username input and confirm visible focus.
2. Press Enter on a blank field and listen for the message with a screen reader.
3. Search for `octocat` and check that loading and completion are announced.
4. Navigate to the card heading and read the handle and count labels.
5. Tab to the profile link and confirm its destination.
6. Switch the OS preference to dark and check text, button and focus contrast.
7. Zoom to 200% and confirm the controls, profile and footer remain reachable.
8. At 320px, test a long account display name and footer wrapping.
9. Repeat the failure case with a blocked API request.

## Automated coverage

The Playwright suite checks seven viewport widths, detects horizontal overflow, exercises keyboard submit and runs axe at 375px and 1440px against a populated profile. Automated checks cover selected WCAG tags. Screen-reader behavior, zoom and usability require manual review.

## Reporting

Use the accessibility issue template. Include browser, viewport, zoom, system color preference, assistive technology and the action that triggered the issue. Copy the text you heard or saw if it contains no private information. See [Testing](docs/testing.md) and [Support](SUPPORT.md).
