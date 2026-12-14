// Every public page, grouped by translation pair. Single source for the sitemap and its check.
import { isLive, toolPath, tools, type Locale } from '../tools/registry.js';

export type PagePair = Partial<Record<Locale, string>>;

const STATIC: PagePair[] = [
    { id: '/id/', en: '/en/' },
    { id: '/id/tentang/', en: '/en/about/' },
    { id: '/id/kontak/', en: '/en/contact/' },
    { id: '/id/faq/', en: '/en/faq/' },
    { id: '/id/privasi/', en: '/en/privacy/' },
    { id: '/id/syarat/', en: '/en/terms/' },
];

export const allPagePairs = (): PagePair[] => [
    ...STATIC,
    ...tools
        .filter(t => isLive(t.id, 'id'))
        .map(t => ({ id: toolPath(t, 'id'), en: toolPath(t, 'en') })),
];
