import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';
import { icons } from '@/js/lib/icons';

const walk = (d: string): string[] =>
  readdirSync(d).flatMap(f => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const toPascal = (n: string) => n.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join('');

describe('icon subset', () => {
  it('contains every literal lucide icon used in the source', () => {
    const files = [...walk('src/js'), ...readdirSync('.').filter(f => f.endsWith('.html'))];
    const missing = new Set<string>();
    for (const f of files) {
      const s = readFileSync(f, 'utf8');
      const names = [
        ...[...s.matchAll(/data-lucide=\\?["']([a-z0-9-]+)/g)].map(m => m[1]),
        ...[...s.matchAll(/'data-lucide', '([a-z0-9-]+)'/g)].map(m => m[1]),
        ...[...s.matchAll(/\bicon: '([a-z0-9-]+)'/g)].map(m => m[1]),
      ];
      names.forEach(n => { if (!(toPascal(n) in icons)) missing.add(`${n} (${f})`); });
    }
    expect([...missing]).toEqual([]);
  });
});
