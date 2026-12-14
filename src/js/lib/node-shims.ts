// pdfkit + blob-stream expect Node globals. Import this FIRST in the tools that use them,
// instead of injecting the polyfills into every page.
import { Buffer } from 'vite-plugin-node-polyfills/shims/buffer';
import process from 'vite-plugin-node-polyfills/shims/process';

const g = globalThis as any;
g.Buffer ??= Buffer;
g.process ??= process;
g.global ??= globalThis;
