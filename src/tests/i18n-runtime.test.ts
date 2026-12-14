// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { t, withMessages, setMessages } from '@/i18n/runtime';

describe('t()', () => {
  it('returns the source when there is no translation', () => {
    expect(t('Gabung PDF')).toBe('Gabung PDF');
  });
  it('translates and interpolates', () => {
    withMessages({ 'Halaman {i} dari {n}': 'Page {i} of {n}' }, () => {
      expect(t('Halaman {i} dari {n}', { i: 2, n: 5 })).toBe('Page 2 of 5');
    });
  });
  it('interpolates even without a translation and keeps unknown placeholders', () => {
    expect(t('Total: {n} {x}', { n: 3 })).toBe('Total: 3 {x}');
  });
  it('withMessages restores the previous messages', () => {
    setMessages({});
    withMessages({ a: 'b' }, () => expect(t('a')).toBe('b'));
    expect(t('a')).toBe('a');
  });
});
