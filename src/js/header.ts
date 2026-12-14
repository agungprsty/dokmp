import { createIcons, icons } from './lib/icons.js';

const initHeader = () => {
    const locale = document.documentElement.lang === 'en' ? 'en' : 'id';
    const home = `/${locale}/`;

    const drawer = document.getElementById('mobile-drawer');
    const menuBtn = document.getElementById('mobile-menu-btn');
    const settingsBtn = document.getElementById('settings-btn');
    const settingsPopover = document.getElementById('settings-popover');
    const fullToggles = [
        document.getElementById('toggle-full-width') as HTMLInputElement | null,
        document.getElementById('mobile-toggle-full') as HTMLInputElement | null,
    ].filter((el): el is HTMLInputElement => Boolean(el));

    const closeDrawer = () => {
        drawer?.classList.remove('is-open');
        menuBtn?.setAttribute('aria-expanded', 'false');
    };
    const closeSettings = () => {
        settingsPopover?.classList.remove('is-open');
        settingsBtn?.setAttribute('aria-expanded', 'false');
    };

    const focusSearch = () => {
        closeDrawer();
        const search = document.getElementById('tool-search') as HTMLInputElement | null;
        if (!search) {
            window.location.assign(`${home}#tools`);
            return;
        }
        search.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => search.focus(), 200);
    };

    menuBtn?.addEventListener('click', () => {
        const open = drawer?.classList.toggle('is-open') ?? false;
        menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));

    settingsBtn?.addEventListener('click', e => {
        e.stopPropagation();
        const open = settingsPopover?.classList.toggle('is-open') ?? false;
        settingsBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', e => {
        if (settingsPopover && !settingsPopover.contains(e.target as Node) && e.target !== settingsBtn) {
            closeSettings();
        }
    });

    const setFull = (on: boolean) => {
        document.body.classList.toggle('is-full-width', on);
        fullToggles.forEach(t => (t.checked = on));
    };
    fullToggles.forEach(t => t.addEventListener('change', () => setFull(t.checked)));

    document.getElementById('mobile-search-btn')?.addEventListener('click', focusSearch);
    document.getElementById('desktop-search-btn')?.addEventListener('click', focusSearch);

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            closeSettings();
            closeDrawer();
        } else if (e.key === '/') {
            const tag = (document.activeElement as HTMLElement | null)?.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
            e.preventDefault();
            focusSearch();
        }
    });

    const allPanel = document.getElementById('nav-all-panel');
    if (allPanel) {
        const showNavCat = (name?: string) => {
            allPanel.querySelectorAll<HTMLElement>('[data-nav-cat]').forEach(b =>
                b.classList.toggle('is-active', b.dataset.navCat === name));
            allPanel.querySelectorAll<HTMLElement>('[data-nav-pane]').forEach(p =>
                p.classList.toggle('is-active', p.dataset.navPane === name));
        };
        allPanel.querySelectorAll<HTMLElement>('.nav-rail-btn').forEach(b =>
            ['pointerenter', 'focus', 'click'].forEach(ev =>
                b.addEventListener(ev, () => showNavCat(b.dataset.navCat))));
    }

    createIcons({ icons });
};

document.addEventListener('DOMContentLoaded', initHeader);
