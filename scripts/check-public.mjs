import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const mode = process.argv[2];
async function get(url) {
    const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
    assert.equal(response.status, 200, url);
    return response;
}
if (mode === 'api') {
    const response = await get('https://api.github.com/users/octocat');
    const data = await response.json();
    assert.equal(data.login, 'octocat');
    assert.equal(new URL(data.html_url).hostname, 'github.com');
    assert.match(response.headers.get('x-ratelimit-remaining') || '', /^\d+$/);
} else if (mode === 'pages') {
    const origin = 'https://brajesh31-dev.github.io/GitScope/';
    for (const file of ['index.html', 'script.js', 'sitemap.xml', 'assets/logo.svg', 'assets/social.png']) {
        const response = await get(origin + file);
        assert.deepEqual(Buffer.from(await response.arrayBuffer()), await readFile(file), file);
    }
} else if (mode === 'cdn') {
    const tag = process.argv[3] || '';
    assert.match(tag, /^v\d+\.\d+\.\d+$/);
    const origin = 'https://cdn.jsdelivr.net/gh/brajesh31-dev/GitScope@' + tag + '/';
    for (const [file, type] of [['script.js', /javascript/], ['assets/logo.svg', /image\/svg\+xml/],
        ['assets/banner.svg', /image\/svg\+xml/], ['assets/social.png', /image\/png/]]) {
        const response = await get(origin + file);
        assert.match(response.headers.get('content-type') || '', type);
        assert.deepEqual(Buffer.from(await response.arrayBuffer()), await readFile(file), file);
    }
} else {
    throw new Error('Expected api, pages, or cdn mode');
}
console.log(mode + ' check passed');
