import { createServer } from 'node:http';
import { cp, mkdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const files = ['index.html', 'script.js', 'robots.txt', 'sitemap.xml', 'humans.txt',
    'assets/logo.svg', 'assets/social.png', 'LICENSE', 'NOTICE.md'];
const contentTypes = {
    '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
    '.svg': 'image/svg+xml', '.png': 'image/png', '.xml': 'application/xml',
    '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8'
};

export function siteServer(directory = '.') {
    return createServer(async (request, response) => {
        const pathname = new URL(request.url, 'http://localhost').pathname;
        const file = pathname === '/' ? 'index.html' : pathname.slice(1);
        if (!files.includes(file)) {
            response.writeHead(404).end();
            return;
        }
        try {
            const body = await readFile(resolve(directory, file));
            const extension = file.includes('.') ? file.slice(file.lastIndexOf('.')) : '.txt';
            response.writeHead(200, { 'Content-Type': contentTypes[extension] }).end(body);
        } catch {
            response.writeHead(404).end();
        }
    });
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
    if (process.argv[2] === 'build') {
        await mkdir('_pages/assets', { recursive: true });
        for (const file of files) await cp(file, resolve('_pages', file));
    } else if (process.argv[2] === 'serve') {
        siteServer().listen(8080, '127.0.0.1', () => console.log('http://127.0.0.1:8080/'));
    }
}
