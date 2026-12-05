import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const origin = 'https://brajesh31-dev.github.io/GitScope/';
const html = await readFile('index.html', 'utf8');
const sitemap = await readFile('sitemap.xml', 'utf8');
for (const markup of [
    'rel="canonical" href="' + origin + '"',
    'property="og:url" content="' + origin + '"',
    'property="og:image" content="' + origin + 'assets/social.png"',
    '<main ', '<h1 ', 'name="description"', 'name="viewport"', 'aria-label="GitHub username"'
]) assert.ok(html.includes(markup), markup);
const jsonld = JSON.parse(html.match(/type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
assert.deepEqual(jsonld['@graph'].map((item) => item['@type']), ['Person', 'WebSite', 'SoftwareApplication']);
assert.deepEqual(jsonld['@graph'][0].alternateName, ['brajesh31', 'brajesh31-dev']);
assert.ok(sitemap.includes('<loc>' + origin + '</loc>'));
assert.match(html, /@tailwindcss\/browser@\d+\.\d+\.\d+" integrity="sha384-[A-Za-z0-9+/=]+"/);
for (const file of ['assets/logo.svg', 'assets/banner.svg', 'assets/social.png']) {
    await access(file);
}
const js = await readFile('script.js', 'utf8');
for (const source of [js, html]) {
    assert.doesNotMatch(source, /piyush|geekyhood|githubuserfinder|gh[pousr]_[a-z0-9]{30,}|github_pat_[a-z0-9_]{30,}/i);
}

const rootDocs = (await readdir('.')).filter((name) => name.endsWith('.md'));
const guides = (await readdir('docs')).filter((name) => name.endsWith('.md')).map((name) => 'docs/' + name);
const markdown = [...rootDocs, ...guides];
const docsByPath = new Map();
const stripCode = (text) => text.replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, '');
for (const file of markdown) docsByPath.set(resolve(file), stripCode(await readFile(file, 'utf8')));

function slug(heading) {
    return heading.toLowerCase().trim().replace(/<[^>]+>|[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
}
for (const [file, contents] of docsByPath) {
    for (const [, raw] of contents.matchAll(/\]\(([^)\s]+)\)/g)) {
        if (/^[a-z][a-z\d+.-]*:/i.test(raw)) {
            const url = new URL(raw);
            assert.ok(['https:', 'http:', 'mailto:'].includes(url.protocol), raw);
            continue;
        }
        const [path, anchor] = raw.split('#');
        const target = path ? resolve(dirname(file), decodeURIComponent(path)) : file;
        await access(target).catch(() => { throw new Error(file + ' has broken link ' + raw); });
        if (anchor && docsByPath.has(target)) {
            const headings = [...docsByPath.get(target).matchAll(/^#{1,6}\s+(.+)$/gm)];
            assert.ok(headings.some(([, title]) => slug(title) === decodeURIComponent(anchor)), file + ' has broken anchor ' + raw);
        }
    }
}
console.log('Validated site metadata, runtime branding, and links in ' + markdown.length + ' Markdown files.');
