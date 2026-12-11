/* RAZHRAN.CV — Projects | V1.0 */
function make(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls)
        n.className = cls;
    if (text != null)
        n.textContent = text;
    return n;
}
function localized(value) {
    return typeof value === 'string' ? value : (value?.[lang] ?? value?.ar ?? value?.en ?? '');
}
function projectLink(p, cls) {
    const a = make('a', cls);
    try {
        const u = new URL(p.url);
        if (['https:', 'http:'].includes(u.protocol))
            a.href = u.href;
    }
    catch {
    }
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
}
function projectCover(p, home = false) {
    const cover = make('div', home ? 'work-preview' : 'catalog-cover');
    cover.style.setProperty('--project-color', p.color || '#667899');
    const mark = make('span', 'cover-mark', p.mark || localized(p.title).slice(0, 2));
    cover.append(mark);
    if (p.icon) {
        const icon = make('img', 'project-brand-icon');
        icon.alt = '';
        icon.loading = 'lazy';
        icon.decoding = 'async';
        icon.addEventListener('load', () => { mark.classList.add('has-brand-icon'); mark.firstChild && mark.firstChild.nodeType === 3 && mark.firstChild.remove(); });
        icon.addEventListener('error', () => icon.remove());
        mark.append(icon);
        icon.src = p.icon;
    }
    if (!home && !p.icon && !p.cover)
        cover.append(make('span', 'cover-note', tr('غلاف تجريبي', 'Placeholder cover')));
    if (p.cover) {
        const img = make('img');
        img.alt = localized(p.title);
        img.loading = 'lazy';
        img.decoding = 'async';
        img.addEventListener('load', () => {
            cover.querySelector('.cover-note')?.remove();
            mark.remove();
        });
        img.addEventListener('error', () => img.remove());
        img.src = p.cover;
        cover.append(img);
    }
    return cover;
}
function projectCard(p, featured) {
    const a = projectLink(p, 'catalog-card' + (featured ? ' is-featured' : ''));
    a.append(projectCover(p));
    const body = make('div', 'catalog-body'), meta = make('div', 'catalog-meta');
    for (const cat of (p.categories?.[lang] || []))
        meta.append(make('span', 'catalog-tag', cat));
    if (p.year) {
        const year = make('time', '', p.year);
        year.dateTime = String(p.year);
        meta.append(year);
    }
    body.append(meta, make(featured ? 'h2' : 'h3', '', localized(p.title)), make('p', '', localized(p.description)));
    const more = make('span', 'catalog-more', tr('اضغط للمزيد', 'Click for more'));
    const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    arrow.setAttribute('viewBox', '0 0 24 24');
    arrow.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(arrow.namespaceURI, 'path');
    path.setAttribute('d', 'M7 17 17 7M7 7h10v10');
    arrow.append(path);
    more.append(arrow);
    body.append(more);
    a.append(body);
    return a;
}
function renderProjects() {
    const projects = Array.isArray(window.PROJECTS) ? window.PROJECTS : [], catalog = $('#project-catalog');
    catalog.replaceChildren();
    const featured = projects.filter(p => p.featured), rest = projects.filter(p => !p.featured);
    if (featured.length) {
        const row = make('div', 'catalog-featured');
        for (const p of featured)
            row.append(projectCard(p, true));
        catalog.append(make('h2', 'catalog-label', tr('أبرز المشاريع', 'Highlighted projects')), row);
    }
    if (rest.length) {
        const grid = make('div', 'catalog-grid');
        grid.setAttribute('role', 'region');
        grid.setAttribute('aria-label', tr('معرض المشاريع', 'Project gallery'));
        grid.tabIndex = 0;
        for (const p of rest)
            grid.append(projectCard(p, false));
        catalog.append(make('h2', 'catalog-label', tr(featured.length ? 'بقية المشاريع' : 'جميع المشاريع', featured.length ? 'More projects' : 'All projects')));
        if (rest.length > 1) {
            const hint = make('p', 'catalog-swipe-hint', tr('↔  اسحب لاستعراض المشاريع', '↔  Swipe to explore projects'));
            catalog.append(hint);
        }
        catalog.append(grid);
    }
    if (!projects.length)
        catalog.append(make('p', 'catalog-empty', tr('لا توجد مشاريع للعرض حالياً.', 'No projects to display yet.')));
    const home = $('.featured-grid');
    home.replaceChildren();
    for (const p of projects.filter(p => p.homeOrder > 0).sort((a, b) => a.homeOrder - b.homeOrder)) {
        const a = projectLink(p, 'work');
        const tpl = document.getElementById('home-preview-' + p.id);
        if (tpl && !p.cover && !p.icon) {
            const fragment = tpl.content.cloneNode(true);
            fragment.querySelectorAll('[data-ar][data-en]').forEach(e => e.textContent = e.dataset[lang]);
            a.append(fragment);
        }
        else
            a.append(projectCover(p, true));
        a.append(make('h3', '', localized(p.title)), make('p', '', localized(p.description)));
        home.append(a);
    }
}
