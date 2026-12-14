// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { LIVE_TOOLS, tools } from '@/tools/registry';
import { toolContentId } from '@/i18n/tools-id';

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const live = [...LIVE_TOOLS];

describe('SEO content for live tools (id)', () => {
  it('every live tool exists, has a slug and content', () => {
    for (const id of live) {
      const t = tools.find(x => x.id === id);
      expect(t, id).toBeDefined();
      expect(t!.slugs.id, `${id} slug`).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(toolContentId[id], `${id} content`).toBeDefined();
    }
  });

  it('slugs and titles are unique', () => {
    const slugs = live.map(id => tools.find(t => t.id === id)!.slugs.id);
    const titles = live.map(id => toolContentId[id].title);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it.each(live)('%s meets the page checklist', id => {
    const c = toolContentId[id];
    expect(c.title.length, 'title length').toBeGreaterThanOrEqual(40);
    expect(c.title.length, 'title length').toBeLessThanOrEqual(65);
    expect(c.description.length, 'description length').toBeGreaterThanOrEqual(110);
    expect(c.description.length, 'description length').toBeLessThanOrEqual(170);
    expect(c.steps.length).toBeGreaterThanOrEqual(3);
    expect(c.steps.length).toBeLessThanOrEqual(5);
    expect(c.faq.length).toBeGreaterThanOrEqual(4);
    expect(c.faq.length).toBeLessThanOrEqual(6);
    const body = [c.intro, ...c.steps, ...c.sections.flatMap(s => [s.heading, s.body]), ...c.faq.flatMap(f => [f.q, f.a])].join(' ');
    expect(words(body), 'word count').toBeGreaterThanOrEqual(300);
    // related ids must exist in the registry
    c.related.forEach(r => expect(tools.some(t => t.id === r), `related ${r}`).toBe(true));
    expect(c.related.filter(r => LIVE_TOOLS.has(r)).length, 'live related links').toBeGreaterThanOrEqual(2);
  });
});
