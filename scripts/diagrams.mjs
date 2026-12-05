import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const dir = await mkdtemp(join(tmpdir(), 'gitscope-diagrams-'));
try {
    const sources = (await readdir('docs')).filter((file) => file.endsWith('.md')).map((file) => 'docs/' + file);
    sources.push('README.md', 'PROJECT_HANDOFF.md');
    const diagrams = [];
    for (const path of sources) {
        const markdown = await readFile(path, 'utf8');
        diagrams.push(...[...markdown.matchAll(/^```mermaid\s*\n[\s\S]*?^```/gm)].map(([block]) => block));
    }
    if (!diagrams.length) throw new Error('No Mermaid diagrams found');
    const input = join(dir, 'source.md');
    const config = join(dir, 'chrome.json');
    await writeFile(input, diagrams.join('\n\n'));
    await writeFile(config, JSON.stringify({
        executablePath: process.env.GITSCOPE_CHROME,
        args: ['--no-sandbox']
    }));
    const cli = 'node_modules/@mermaid-js/mermaid-cli/src/cli.js';
    const result = spawnSync(process.execPath, [cli, '-i', input, '-o', join(dir, 'output.md'), '-p', config], { stdio: 'inherit' });
    if (result.error) throw result.error;
    if (result.status !== 0) process.exitCode = 1;
} finally {
    await rm(dir, { recursive: true, force: true });
}
