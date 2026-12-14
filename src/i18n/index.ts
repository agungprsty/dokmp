import { id } from './id.js';
import { en } from './en.js';
import type { Locale } from '../tools/registry.js';

const dicts = { id, en } as const;

export const useT = (locale: Locale) => dicts[locale];
export const locales: Locale[] = ['id', 'en'];
export const defaultLocale: Locale = 'id';
