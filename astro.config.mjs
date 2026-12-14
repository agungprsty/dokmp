// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { nodePolyfills } from 'vite-plugin-node-polyfills';
import { fileURLToPath } from 'node:url';

export default defineConfig({
    output: 'static',
    // Set SITE_URL to the production origin; canonical/hreflang/sitemap are built from it.
    site: process.env.SITE_URL ?? 'http://localhost:4321',
    // Static fallback; the real 301 goes in public/_redirects at release (Phase 5).
    redirects: { '/': '/id/' },
    // One canonical form for every URL: /id/gabung-pdf/ (directory index), works on any static host.
    trailingSlash: 'always',
    i18n: {
        defaultLocale: 'id',
        locales: ['id', 'en'],
        routing: { prefixDefaultLocale: true },
    },
    vite: {
        // Rolldown build does not apply the plugin's `global` injection; blob-stream/pdfkit need it.
        define: { global: 'globalThis' },
        plugins: [
            tailwindcss(),
            // Only 3 security tools (pdfkit + blob-stream) need these; they stay out of the homepage chunk.
            nodePolyfills({
                // protocolImports must stay off: it aliases `node:*` imports, which breaks Astro's own dev server ("exports is not defined").
                protocolImports: false,
                include: ['buffer', 'stream', 'util', 'zlib', 'process'],
                globals: { Buffer: true, global: true, process: true },
            }),
        ],
        resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
        // Browser-only aliases: applied to the SSR/dev server they pull CJS shims into Node ("exports is not defined").
        environments: {
            client: { resolve: { alias: { stream: 'stream-browserify', zlib: 'browserify-zlib' } } },
        },
        optimizeDeps: { include: ['pdfkit', 'blob-stream'] },
    },
});
