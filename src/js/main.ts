import { createIcons, icons } from './lib/icons.js';

const init = () => {
    let activeCategory = 'Semua';
    let query = '';

    const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
    const categorySelect = $<HTMLSelectElement>('category-select');
    const search = $<HTMLInputElement>('tool-search');
    const clearBtn = $('search-clear');
    const count = $('tools-count');
    const countTemplate = count.dataset.countTemplate ?? '{n}';
    const empty = $('tools-empty');
    const grid = $('tool-grid');
    const drawer = $('mobile-drawer');
    const menuBtn = $('mobile-menu-btn');
    const settingsBtn = $('settings-btn');
    const settingsPopover = $('settings-popover');
    const fullToggles = [$<HTMLInputElement>('toggle-full-width'), $<HTMLInputElement>('mobile-toggle-full')];
    const compactToggles = [$<HTMLInputElement>('toggle-compact-mode'), $<HTMLInputElement>('mobile-toggle-compact')];
    const viewDefaultBtn = $('view-default-btn');
    const viewCompactBtn = $('view-compact-btn');

    const cardEls = Array.from(grid.querySelectorAll<HTMLElement>('.tool-card')).map(el => ({
        el,
        category: el.dataset.category ?? '',
        popular: el.dataset.popular === '1',
        searchable: `${el.querySelector('.tool-title')?.textContent ?? ''} ${el.querySelector('.tool-desc')?.textContent ?? ''} ${el.dataset.category ?? ''}`.toLowerCase(),
    }));

    const renderTools = () => {
        const q = query.trim().toLowerCase();
        let shownCount = 0;
        for (const card of cardEls) {
            const catMatch = activeCategory === 'Semua' || (activeCategory === 'Populer' ? card.popular : card.category === activeCategory);
            const visible = catMatch && (!q || card.searchable.includes(q));
            card.el.classList.toggle('hidden', !visible);
            if (visible) shownCount++;
        }

        count.textContent = countTemplate.replace('{n}', String(shownCount));
        empty.classList.toggle('is-visible', shownCount === 0);
    };

    const setQuery = (value: string) => {
        query = value;
        search.value = value;
        search.classList.toggle('has-value', value.length > 0);
        clearBtn.classList.toggle('is-visible', value.length > 0);
        renderTools();
    };

    categorySelect.addEventListener('change', () => {
        activeCategory = categorySelect.value;
        renderTools();
    });
    search.addEventListener('input', () => setQuery(search.value));
    clearBtn.addEventListener('click', () => { setQuery(''); search.focus(); });
    $('reset-filters-btn').addEventListener('click', () => {
        activeCategory = 'Semua';
        categorySelect.value = 'Semua';
        setQuery('');
    });

    const setCompact = (on: boolean) => {
        grid.classList.toggle('is-compact', on);
        compactToggles.forEach(t => (t.checked = on));
        viewDefaultBtn.classList.toggle('is-active', !on);
        viewCompactBtn.classList.toggle('is-active', on);
    };
    const setFull = (on: boolean) => {
        document.body.classList.toggle('is-full-width', on);
        fullToggles.forEach(t => (t.checked = on));
    };
    compactToggles.forEach(t => t.addEventListener('change', () => setCompact(t.checked)));
    fullToggles.forEach(t => t.addEventListener('change', () => setFull(t.checked)));
    viewDefaultBtn.addEventListener('click', () => setCompact(false));
    viewCompactBtn.addEventListener('click', () => setCompact(true));

    const closeDrawer = () => { drawer.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); };
    const closeSettings = () => { settingsPopover.classList.remove('is-open'); settingsBtn.setAttribute('aria-expanded', 'false'); };
    const focusSearch = () => {
        closeDrawer();
        search.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => search.focus(), 200);
    };

    menuBtn.addEventListener('click', () => {
        const open = drawer.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));
    settingsBtn.addEventListener('click', e => {
        e.stopPropagation();
        const open = settingsPopover.classList.toggle('is-open');
        settingsBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', e => {
        if (!settingsPopover.contains(e.target as Node) && e.target !== settingsBtn) closeSettings();
    });
    $('mobile-search-btn').addEventListener('click', focusSearch);
    $('desktop-search-btn').addEventListener('click', focusSearch);
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') { closeSettings(); closeDrawer(); }
        else if (e.key === '/') {
            const tag = (document.activeElement as HTMLElement | null)?.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
            e.preventDefault();
            focusSearch();
        }
    });

    const allPanel = $('nav-all-panel');
    const showNavCat = (name?: string) => {
        allPanel.querySelectorAll<HTMLElement>('[data-nav-cat]').forEach(b => b.classList.toggle('is-active', b.dataset.navCat === name));
        allPanel.querySelectorAll<HTMLElement>('[data-nav-pane]').forEach(p => p.classList.toggle('is-active', p.dataset.navPane === name));
    };
    allPanel.querySelectorAll<HTMLElement>('.nav-rail-btn').forEach(b =>
        ['pointerenter', 'focus', 'click'].forEach(ev => b.addEventListener(ev, () => showNavCat(b.dataset.navCat))));

    const hero = document.getElementById('hero-section');
    if (hero && window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        let raf = 0;
        let x = 0;
        let y = 0;
        const paint = () => {
            raf = 0;
            const rect = hero.getBoundingClientRect();
            hero.style.setProperty('--mx', `${x - rect.left}px`);
            hero.style.setProperty('--my', `${y - rect.top}px`);
            hero.style.setProperty('--hero-glow', '1');
        };
        hero.addEventListener('pointermove', e => {
            x = e.clientX;
            y = e.clientY;
            if (!raf) raf = requestAnimationFrame(paint);
        });
        hero.addEventListener('pointerleave', () => {
            if (raf) { cancelAnimationFrame(raf); raf = 0; }
            hero.style.setProperty('--hero-glow', '0');
        });
    }

    createIcons({ icons });
};

document.addEventListener('DOMContentLoaded', init);
