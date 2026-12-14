// Tiny gettext-style runtime. The Indonesian source text IS the key, so Indonesian pages need no dictionary
// at all; /en/ pages load messages-en.ts. Pure (no document/window): usable at build time and in the browser.
//   t('Memproses halaman {i} dari {n}...', { i: 3, n: 10 })
type Params = Record<string, string | number>;

let messages: Record<string, string> = {};

export const setMessages = (m: Record<string, string>) => { messages = m; };

export const t = (source: string, params?: Params): string => {
    const text = messages[source] ?? source;
    return params ? text.replace(/\{(\w+)\}/g, (m, k) => (k in params ? String(params[k]) : m)) : text;
};

/** Run a synchronous renderer with a locale's messages, then restore. Safe because it never awaits. */
export const withMessages = <T>(m: Record<string, string>, fn: () => T): T => {
    const prev = messages;
    messages = m;
    try { return fn(); } finally { messages = prev; }
};
