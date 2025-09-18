// ESM script to generate sitemap.xml and robots.txt for both dist (prod) and public (dev)
// Uses SITE_URL env var, defaults to https://quickresponse.codes
import { writeFile, mkdir } from 'node:fs/promises';
import { resolve as pathResolve } from 'node:path';

const SITE_URL = (process.env.SITE_URL || 'https://quickresponse.codes').replace(/\/$/, '');
const routes = [
  '/',
  // Add more routes here as routing expands, e.g. '/advanced-features'
];

function sitemapXml(urls) {
  const urlset = urls.map(u => `    <url>\n      <loc>${SITE_URL}${u}</loc>\n      <changefreq>weekly</changefreq>\n      <priority>${u === '/' ? '1.0' : '0.7'}</priority>\n    </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlset}\n</urlset>\n`;
}

function robotsTxt() {
  return `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}

async function ensureDir(dir) {
  await mkdir(dir, { recursive: true });
}

async function writeOutputs(baseDir) {
  const distDir = pathResolve(baseDir, 'dist');
  const publicDir = pathResolve(baseDir, 'public');
  const sm = sitemapXml(routes);
  const rb = robotsTxt();

  await ensureDir(distDir);
  await writeFile(pathResolve(distDir, 'sitemap.xml'), sm, 'utf-8');
  await writeFile(pathResolve(distDir, 'robots.txt'), rb, 'utf-8');

  // Keep dev copies up-to-date for local serving if needed
  await ensureDir(publicDir);
  await writeFile(pathResolve(publicDir, 'sitemap.xml'), sm, 'utf-8');
  await writeFile(pathResolve(publicDir, 'robots.txt'), rb, 'utf-8');
}

(async () => {
  try {
    const base = process.cwd();
    await writeOutputs(base);
    console.log(`[sitemap] Generated sitemap.xml and robots.txt for ${SITE_URL}`);
  } catch (err) {
    console.error('[sitemap] generation failed:', err);
    process.exitCode = 1;
  }
})();
