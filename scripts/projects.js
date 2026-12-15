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
    const hardware = projects.filter(p => p.group === "hardware");
    const featured = projects.filter(p => p.featured && p.group !== "hardware"), rest = projects.filter(p => !p.featured && p.group !== "hardware");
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
    if (hardware.length) {
        const section = make("section", "hardware-section");
        section.append(make("h2", "catalog-label", tr("مشاريع الهاردوير", "Hardware projects")));
        hardware.forEach(p => section.append(hardwareCard(p)));
        catalog.append(section);
    }
    if (!projects.length)
        catalog.append(make('p', 'catalog-empty', tr('لا توجد مشاريع للعرض حالياً.', 'No projects to display yet.')));
    const home = $('.featured-grid');
    home.replaceChildren();
    for (const p of projects.filter(p => p.homeOrder > 0).sort((a, b) => a.homeOrder - b.homeOrder)) {
        const a = projectLink(p, 'work');
        const tpl = document.getElementById('home-preview-' + p.id);
        if (tpl) {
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

function hardwareCard(p) {
    const card = make('article', 'catalog-card hardware-card');
    const cover = make('div', 'hardware-cover');
    const scene = make('div', 'hardware-scene');
    const art = make('img', 'hardware-art');
    art.src = 'assets/projects/presence-board.svg';
    art.alt = tr('رسم توضيحي لشاشة ESP32 متصلة بالخادم', 'Illustration of an ESP32 display connected to a cloud API');
    scene.append(art);
    const live = make('div', 'hardware-display');
    const header = make('div', 'hardware-display-head');
    header.append(make('span', '', 'RAZHRAN'), make('span', 'hardware-online', '● Cloud online'));
    const screen = make('div', 'hardware-screen-content');
    const demo = make('button', 'hardware-demo-button', tr('غيّر الحالة', 'Change mode'));
    demo.type = 'button';
    const modes = [{label:'WORKING', title:'Working', detail:'Personal activity', symbol:'↗'}, {label:'SPOTIFY',title:'Now playing',detail:'Live track metadata',symbol:'♫'}, {label:'CUSTOM',title:'Living',detail:'Personal activity',symbol:'✦'}];
    let active = 0;
    function updateDemo(){const m=modes[active];const icon=make('span','hardware-demo-icon',m.symbol);const info=make('div','hardware-demo-info');info.append(make('small','',m.label),make('strong','',m.title),make('span','',m.detail));if(active===1)info.append(make('span','hardware-demo-progress'));screen.replaceChildren(icon,info);}
    demo.addEventListener('click',()=>{active=(active+1)%modes.length;updateDemo();});
    screen.setAttribute('aria-live','polite');updateDemo();live.append(header,screen,demo);scene.append(live);cover.append(scene,make('span','hardware-caption',tr('محاكاة تفاعلية • ليست اتصالاً فعلياً','Interactive demo · not connected')));
    const body=make('div','catalog-body'),meta=make('div','catalog-meta');
    for(const cat of p.categories[lang] || [])meta.append(make('span','catalog-tag',cat));
    const year=make('time','',p.year);year.dateTime=String(p.year);meta.append(year);
    body.append(meta,make('h3','',localized(p.title)),make('p','',localized(p.description)));
    body.append(make('span','hardware-tools','PlatformIO · C++ · Cloudflare Workers · REST API'));
    card.append(cover,body);return card;
}
