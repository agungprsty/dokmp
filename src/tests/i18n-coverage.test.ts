// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';
import { messagesEn } from '@/i18n/messages-en';

const walk = (d: string): string[] =>
  readdirSync(d).flatMap(f => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const literals = (): Map<string, string> => {
  const found = new Map<string, string>();
  for (const f of walk('src/js').filter(f => f.endsWith('.ts'))) {
    const s = readFileSync(f, 'utf8');
    for (const m of s.matchAll(/(?<![\w.$])t\(\s*(?:'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`([^`$]*)`)/g)) {
      const v = (m[1] ?? m[2] ?? m[3]).replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\\\/g, '\\');
      found.set(v, f);
    }
  }
  return found;
};

describe('English message coverage', () => {
  it('has a translation for every t() literal', () => {
    const missing = [...literals()].filter(([k]) => !(k in messagesEn)).map(([k, f]) => `${f}: ${k}`);
    expect(missing).toEqual([]);
  });

  it('keeps the same {placeholders} as the source', () => {
    const ph = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(',');
    const bad = Object.entries(messagesEn).filter(([k, v]) => ph(k) !== ph(v)).map(([k]) => k);
    expect(bad).toEqual([]);
  });

  it('has no stale keys', () => {
    const used = literals();
    const stale = Object.keys(messagesEn).filter(k => !used.has(k));
    expect(stale).toEqual([]);
  });
});
