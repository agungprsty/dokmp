// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { toolTemplates } from '@/js/toolTemplates';

describe('toolTemplates (build-time safe)', () => {
  it('renders every template in Node without a DOM', () => {
    expect(typeof document).toBe('undefined');
    const ids = Object.keys(toolTemplates);
    expect(ids.length).toBeGreaterThan(40);
    for (const id of ids) expect(toolTemplates[id]()).toContain('<');
  });
});
