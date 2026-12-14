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
    compactToggles.forEach(t => t.addEventListener('change', () => setCompact(t.checked)));
    viewDefaultBtn.addEventListener('click', () => setCompact(false));
    viewCompactBtn.addEventListener('click', () => setCompact(true));
};

document.addEventListener('DOMContentLoaded', init);
