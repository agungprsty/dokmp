import type { APIRoute } from 'astro';
import { allPagePairs } from '../lib/site-pages.js';

// Hand-built instead of @astrojs/sitemap: our slugs differ per language (gabung-pdf / merge-pdf),
// which that integration cannot pair, and a wrong hreflang pair is worse than none.
export const GET: APIRoute = ({ site }) => {
    const abs = (p: string) => new URL(p, site).href;
    const urls = allPagePairs().flatMap(pair =>
        (Object.entries(pair) as [string, string][])
            .filter(([, path]) => path)
            .map(([, path]) => {
                const alts = (Object.entries(pair) as [string, string][])
                    .filter(([, p]) => p)
                    .map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(p)}"/>`);
                if (pair.id) alts.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(pair.id)}"/>`);
                return `  <url>\n    <loc>${abs(path)}</loc>\n${alts.join('\n')}\n  </url>`;
            }),
    );
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
    return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
