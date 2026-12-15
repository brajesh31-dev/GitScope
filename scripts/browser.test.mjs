import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdir } from 'node:fs/promises';
import { siteServer } from './site.mjs';

const widths = [320, 375, 425, 768, 1024, 1440, 1920];
const screenshotDir = process.env.GITSCOPE_SCREENSHOTS;
const baseline = process.env.GITSCOPE_BASELINE;
const profile = {
    login: 'octocat', name: 'The Octocat', bio: 'Sample public GitHub profile.',
    location: 'San Francisco', company: 'GitHub',
    public_repos: 8, followers: 100, following: 9,
    avatar_url: 'https://avatars.githubusercontent.com/u/583231?v=4',
    html_url: 'https://github.com/octocat', url: 'https://api.github.com/users/octocat'
};
let browser;
let server;
let origin;

before(async () => {
    browser = await chromium.launch({ executablePath: process.env.GITSCOPE_CHROME });
    server = siteServer(baseline);
    const listening = once(server, 'listening');
    server.listen(0, '127.0.0.1');
    await listening;
    origin = 'http://127.0.0.1:' + server.address().port;
});

after(async () => {
    await browser?.close();
    server?.close();
});

async function openPage(t, width = 1024) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: 'light' });
    const page = await context.newPage();
    t.after(() => context.close());
    await page.goto(origin);
    await page.waitForFunction(() => getComputedStyle(document.querySelector('form')).display === 'flex');
    return page;
}

if (baseline) {
    for (const width of widths) test('original form submission at ' + width, async (t) => {
        const page = await openPage(t, width);
        await mkdir(screenshotDir, { recursive: true });
        await page.screenshot({ path: screenshotDir + '/original-' + width + '.png' });
        await page.route('https://api.github.com/users/octocat', async (route) => {
            await route.fulfill({ json: profile });
        });
        await page.locator('.usernameinp').fill('octocat');
        const request = page.waitForRequest('https://api.github.com/users/octocat');
        const reload = page.waitForNavigation();
        await page.locator('.search').click();
        await Promise.all([request, reload]);
        assert.equal(await page.locator('.card').textContent().then((value) => value.trim()), '');
    });
} else {
    for (const width of widths) test('render and fit at ' + width, async (t) => {
        const page = await openPage(t, width);
        const pageErrors = [];
        page.on('pageerror', (error) => pageErrors.push(error.message));
        await page.route('https://api.github.com/users/octocat', (route) => route.fulfill({ json: profile }));
        await page.getByRole('textbox', { name: 'GitHub username' }).fill(' octocat ');
        await page.getByRole('textbox').press('Enter');
        await page.getByRole('heading', { name: 'The Octocat' }).waitFor();
        assert.equal(await page.getByRole('link', { name: 'View Full Profile' }).getAttribute('href'), profile.html_url);
        assert.equal(await page.getByText('🏢 GitHub', { exact: true }).count(), 1);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        assert.deepEqual(pageErrors, []);
        if ([375, 1440].includes(width)) {
            const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
            assert.deepEqual(violations.map(({ id, nodes }) => [id, nodes.map(({ target }) => target)]), []);
        }
        if (screenshotDir) {
            await mkdir(screenshotDir, { recursive: true });
            await page.locator('img[data-avatar]').evaluate((image) => image.decode());
            await page.screenshot({ path: screenshotDir + '/profile-' + width + '.png' });
        }
    });

    test('invalid input, loading, texts and recovery', async (t) => {
        const page = await openPage(t);
        let requests = 0;
        await page.route('https://api.github.com/**', async (route) => {
            requests++;
            const name = new URL(route.request().url()).pathname.split('/').at(-1);
            if (name === 'missing') return route.fulfill({ status: 404 });
            if (name === 'limited') return route.fulfill({ status: 403, headers: { 'x-ratelimit-remaining': '0', 'access-control-expose-headers': 'x-ratelimit-remaining' } });
            if (name === 'offline') return route.abort();
            await new Promise((done) => setTimeout(done, 300));
            return route.fulfill({ json: {
                login: name, bio: '<b>literal</b>', avatar_url: 'https://example.com/image',
                html_url: 'https://example.com/octocat', public_repos: 0
            } });
        });
        const input = page.getByRole('textbox');
        for (const [name, message] of [
            ['', 'Enter a GitHub username.'],
            ['a/b', 'Enter an account name of up to 39 letters, digits and single internal hyphens.'],
            ['missing', 'GitHub user not found.'],
            ['limited', 'GitHub request limit reached. Please try again later.'],
            ['offline', 'Could not load the profile. Check your connection and try again.']
        ]) {
            await input.fill(name);
            await input.press('Enter');
            await page.locator('.card').getByText(message, { exact: true }).waitFor();
        }
        await input.fill('octocat');
        await input.press('Enter');
        await page.locator('.card[aria-busy="true"]').waitFor();
        assert.equal(await page.getByRole('button', { name: 'Search' }).isDisabled(), true);
        await input.press('Enter');
        await page.getByRole('heading', { name: 'octocat', exact: true }).waitFor();
        assert.equal(requests, 4);
        assert.equal(await page.locator('.card b, .card img, .card a').count(), 0);
        assert.equal(await page.getByText('<b>literal</b>', { exact: true }).count(), 1);
        assert.equal(await page.getByText('0', { exact: true }).count(), 1);
    });

    test('a slow lookup times out and allows a fresh search', async (t) => {
        const page = await openPage(t);
        await page.clock.install();
        let requests = 0;
        let allowLateReply;
        const delayed = new Promise(resolve => { allowLateReply = resolve; });
        t.after(allowLateReply);
        await page.route('https://api.github.com/users/slow-fixture', async (route) => {
            requests++;
            await delayed;
            await route.fulfill({ json: { ...profile, name: 'Late response' } }).catch(() => {});
        });
        await page.route('https://api.github.com/users/octocat', route => {
            requests++;
            return route.fulfill({ json: profile });
        });

        const input = page.getByRole('textbox', { name: 'GitHub username' });
        const search = page.getByRole('button', { name: 'Search' });
        const started = page.waitForRequest('https://api.github.com/users/slow-fixture');
        await input.fill('slow-fixture');
        await input.press('Enter');
        await started;
        await page.locator('.card[aria-busy="true"]').waitFor();
        assert.equal(await search.isDisabled(), true);

        await page.clock.fastForward(10_001);
        await page.locator('.card').getByText('GitHub took too long to respond. Please try again.', { exact: true }).waitFor();
        assert.equal(await search.isEnabled(), true);
        assert.equal(await page.locator('.card').getAttribute('aria-busy'), null);

        await input.fill('octocat');
        await input.press('Enter');
        await page.getByRole('heading', { name: 'The Octocat' }).waitFor();
        allowLateReply();
        assert.equal(await page.getByText('Late response', { exact: true }).count(), 0);
        assert.equal(requests, 2);
    });

}
