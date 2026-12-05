import { readFile, readdir, writeFile } from 'node:fs/promises';

const repo = process.env.GITHUB_REPOSITORY;
const token = process.env.GITHUB_TOKEN;
if (!repo || !token) throw new Error('GitHub repository and workflow token are required');

async function api(path, optional = false) {
    const response = await fetch('https://api.github.com/repos/' + repo + path, {
        headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token },
        signal: AbortSignal.timeout(15000)
    });
    if (optional && response.status === 404) return null;
    if (!response.ok) throw new Error('GitHub response ' + response.status + ' for ' + path);
    return response.json();
}

async function latest(workflow, filter = '') {
    const data = await api('/actions/workflows/' + workflow + '/runs?status=completed&per_page=1' + filter);
    return data.workflow_runs[0];
}
function state(run) {
    return run ? '[' + run.conclusion + ' · ' + run.head_sha.slice(0, 7) + '](' + run.html_url + ')' : 'No completed run';
}
const [metadata, release, ci, pages, docs, root] = await Promise.all([
    api(''), api('/releases/latest', true), latest('ci.yml', '&branch=main'),
    latest('deploy-pages.yml', '&branch=main'), readdir('docs'), readdir('.')
]);
let cdn;
if (release) {
    const runs = await api('/actions/workflows/cdn-check.yml/runs?status=completed&per_page=30');
    cdn = runs.workflow_runs.find((run) => run.display_title === 'CDN check ' + release.tag_name);
}
const count = [...docs, ...root].filter((file) => file.endsWith('.md')).length;
const snapshot = [
    '| Signal | Latest value |', '| --- | --- |',
    '| Stars / forks | ' + metadata.stargazers_count + ' / ' + metadata.forks_count + ' |',
    '| Markdown guides (root and docs/) | ' + count + ' |',
    '| CI, browser tests and live API | ' + state(ci) + ' |',
    '| Pages deployment | ' + state(pages) + ' |',
    '| Latest release | ' + (release ? '[' + release.tag_name + '](' + release.html_url + ')' : 'No published release') + ' |',
    '| CDN check for release tag | ' + state(cdn) + ' |'
].join('\n');
const readme = await readFile('README.md', 'utf8');
const markers = /<!-- status:start -->[\s\S]*?<!-- status:end -->/g;
if ([...readme.matchAll(markers)].length !== 1) throw new Error('Expected one README status block');
const updated = readme.replace(markers, () => '<!-- status:start -->\n' + snapshot + '\n<!-- status:end -->');
if (updated !== readme) await writeFile('README.md', updated);
