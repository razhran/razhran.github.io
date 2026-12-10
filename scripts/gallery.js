/* RAZHRAN.CV — Gallery | V1.0 */
/* Gallery data, masonry filters, image viewer */
let designFilter = 'all', designLimit = 12, designCurrent = null, designIndex = 0, designFocus = null, zoom = 1, panX = 0, panY = 0, fitW = 1, fitH = 1, loadToken = 0, activePointers = new Map(), gesture = null, lastTap = 0;
const designs = () => Array.isArray(window.DESIGNS) ? window.DESIGNS.filter(d => d.images?.length) : [];
const cats = d => (d.categories?.[lang] || []).slice(0, 2);
function designIcon(d) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS(s.namespaceURI, 'path');
    p.setAttribute('d', d);
    s.append(p);
    return s;
}
function renderCalendarCollection(items) {
    const section = $('#calendar-collection'), grid = $('#calendar-grid');
    if (!section || !grid)
        return;
    const works = items.filter(d => d.series === 'academic-weeks').sort((a, b) => a.year - b.year);
    section.hidden = works.length === 0 || designFilter !== 'all';
    $('#calendar-title').textContent = tr('توزيع الأسابيع الدراسية', 'Academic weeks calendars');
    $('#calendar-subtitle').textContent = tr('2024 — 2026', '2024 — 2026');
    grid.replaceChildren();
    if (section.hidden)
        return;
    for (const d of works) {
        const b = make('button', 'calendar-card');
        b.type = 'button';
        b.dataset.design = d.id;
        b.setAttribute('aria-label', localized(d.title));
        const art = make('span', 'calendar-art');
        const positions = [['0%', '0deg', '0%'], ['-30%', '-8deg', '-39%'], ['30%', '8deg', '39%']];
        d.images.slice(0, 3).forEach((p, i) => {
            const img = make('img');
            img.src = p.thumb;
            img.alt = '';
            img.loading = 'lazy';
            img.decoding = 'async';
            const v = positions[i];
            img.style.setProperty('--offset', v[0]);
            img.style.setProperty('--rotate', v[1]);
            img.style.setProperty('--spread', v[2]);
            art.append(img);
        });
        const info = make('span', 'calendar-info'), copy = make('span');
        copy.append(make('strong', 'calendar-year', d.year), make('span', 'calendar-terms', d.termRange));
        const count = make('span', 'calendar-count');
        count.append(designIcon('M4 7h13v13H4zM8 3h13v13'), document.createTextNode(d.images.length + ' ' + tr('صفحات', 'pages')));
        info.append(copy, count);
        b.append(art, info);
        b.onclick = () => openDesign(d, b);
        grid.append(b);
    }
}
function renderDesigns() {
    const grid = $('#design-grid'), filters = $('#design-filters');
    if (!grid)
        return;
    const works = designs();
    const keys = new Map();
    for (const d of works) {
        const ar = d.categories?.ar || [], en = d.categories?.en || [];
        for (let i = 0; i < Math.min(2, Math.max(ar.length, en.length)); i++) {
            const key = en[i] || ar[i];
            if (key)
                keys.set(key, (lang === 'ar' ? ar[i] : en[i]) || key);
        }
    }
    if (designFilter !== 'all' && !keys.has(designFilter))
        designFilter = 'all';
    filters.replaceChildren();
    for (const [key, label] of [['all', tr('الكل', 'All')], ...keys]) {
        const b = make('button', '', label);
        b.type = 'button';
        b.setAttribute('aria-pressed', String(key === designFilter));
        b.onclick = () => {
            designFilter = key;
            designLimit = 12;
            renderDesigns();
            [...filters.children].find(x => x.getAttribute('aria-pressed') === 'true')?.focus({ preventScroll: true });
        };
        filters.append(b);
    }
    renderCalendarCollection(works);
    const list = works.filter(d => designFilter === 'all' ? d.series !== 'academic-weeks' : [...(d.categories?.en || []).slice(0, 2), ...(d.categories?.ar || []).slice(0, 2)].includes(designFilter));
    grid.replaceChildren();
    for (const d of list.slice(0, designLimit)) {
        const cover = d.images[0], b = make('button', 'design-tile');
        b.type = 'button';
        b.dataset.design = d.id;
        b.setAttribute('aria-label', localized(d.title));
        const wrap = make('span', 'design-image');
        if (cover.transparent || cover.matte)
            wrap.style.background = cover.matte || '#f6f6f6';
        wrap.style.aspectRatio = `${cover.width || 4}/${cover.height || 3}`;
        const img = make('img');
        img.src = cover.thumb || cover.src;
        img.alt = localized(d.title);
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = cover.width || 4;
        img.height = cover.height || 3;
        wrap.append(img);
        if (d.images.length > 1) {
            const badge = make('span', 'design-stack');
            badge.append(designIcon('M4 7h13v13H4zM8 3h13v13'), document.createTextNode(String(d.images.length)));
            wrap.append(badge);
        }
        b.append(wrap, make('span', 'design-tile-name', localized(d.title)), make('span', 'design-tile-meta', [...cats(d), d.year].filter(Boolean).join(' · ')));
        b.onclick = () => openDesign(d, b);
        grid.append(b);
    }
    $('#design-more').hidden = list.length <= designLimit;
    $('#design-more').textContent = tr('عرض المزيد', 'Load more');
    $('#design-empty').hidden = list.length > 0;
    $('#design-empty').textContent = tr('ما فيه تصاميم في هذا القسم.', 'No designs in this category.');
    $('#design-demo').hidden = !works.some(d => d.demo);
    $('#design-demo').textContent = tr('الأعمال المعروضة حاليًا نماذج تجريبية للمعرض.', 'These are demo artworks for testing the gallery.');
    if (designCurrent && $('#design-viewer').open)
        updateDesignInfo();
}
function updateDesignInfo() {
    if (!designCurrent)
        return;
    const d = designCurrent;
    updateCalendarPageLabel();
    $('#viewer-title').textContent = localized(d.title);
    $('#viewer-desc').textContent = localized(d.description);
    $('#viewer-info').dir = lang === 'ar' ? 'rtl' : 'ltr';
    const meta = $('#viewer-meta');
    meta.replaceChildren();
    for (const c of cats(d))
        meta.append(make('span', '', c));
    if (d.year)
        meta.append(make('time', '', d.year));
    $('#viewer-demo').hidden = !d.demo;
    $('#viewer-demo').textContent = tr('عمل تجريبي', 'Demo artwork');
    $('#viewer-hint').textContent = tr('كبّر بإصبعين أو بعجلة الماوس. اسحب الصورة بعد التكبير، واضغط مرتين للعودة أو التكبير.', 'Pinch or scroll to zoom. Drag to pan, and double-tap or double-click to zoom or reset.');
    const labels = { close: ['إغلاق', 'Close'], out: ['تصغير', 'Zoom out'], in: ['تكبير', 'Zoom in'], fit: ['احتواء الصورة', 'Fit image'], full: ['عرض موسع', 'Immersive view'], prev: ['الصورة السابقة', 'Previous image'], next: ['الصورة التالية', 'Next image'] };
    for (const [key, val] of Object.entries(labels)) {
        const b = $(`[data-viewer="${key}"]`);
        b.title = tr(...val);
        b.setAttribute('aria-label', tr(...val));
    }
}
function openDesign(d, b) {
    designCurrent = d;
    designFocus = b;
    designIndex = 0;
    const dialog = $('#design-viewer');
    dialog.classList.remove('viewer-immersive');
    dialog.classList.toggle('viewer-single', d.images.length === 1);
    $('[data-viewer="full"]').setAttribute('aria-pressed', 'false');
    updateDesignInfo();
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    const thumbs = $('#viewer-thumbs');
    thumbs.replaceChildren();
    d.images.forEach((p, i) => {
        const bt = make('button', 'viewer-thumb');
        bt.type = 'button';
        bt.setAttribute('aria-label', p.label ? localized(p.label) : tr('الصورة ', 'Image ') + (i + 1));
        const img = make('img');
        img.src = p.thumb || p.src;
        if (p.matte)
            img.style.background = p.matte;
        img.alt = '';
        img.decoding = 'async';
        bt.append(img);
        bt.onclick = () => setDesignImage(i);
        thumbs.append(bt);
    });
    setDesignImage(0);
    $('[data-viewer="close"]').focus();
}
function updateCalendarPageLabel() {
    const e = $('#calendar-page-label'), p = designCurrent?.images[designIndex];
    if (e) {
        e.hidden = !p?.label;
        e.textContent = p?.label ? localized(p.label) : '';
    }
}
function setDesignImage(i) {
    if (!designCurrent || i < 0 || i >= designCurrent.images.length)
        return;
    designIndex = i;
    updateCalendarPageLabel();
    zoom = 1;
    panX = panY = 0;
    activePointers.clear();
    gesture = null;
    const p = designCurrent.images[i], img = $('#viewer-image'), status = $('#viewer-status'), token = ++loadToken;
    img.alt = localized(designCurrent.title) + ' — ' + (i + 1);
    img.style.background = p.matte || (p.transparent ? '#f6f6f6' : 'transparent');
    img.style.visibility = 'hidden';
    status.hidden = false;
    status.textContent = tr('جاري تحميل الصورة…', 'Loading image…');
    img.onload = () => {
        if (token !== loadToken)
            return;
        status.hidden = true;
        img.style.visibility = 'visible';
        fitImage();
    };
    img.onerror = () => {
        if (token !== loadToken)
            return;
        status.textContent = tr('تعذر تحميل الصورة', 'Could not load image');
        img.style.visibility = 'hidden';
    };
    img.src = p.src || p.thumb;
    if (img.complete && img.naturalWidth)
        img.onload();
    $('#viewer-count').textContent = `${i + 1} / ${designCurrent.images.length}`;
    $$('.viewer-thumb').forEach((b, j) => b.setAttribute('aria-current', String(j === i)));
    $('[data-viewer="prev"]').disabled = i === 0;
    $('[data-viewer="next"]').disabled = i === designCurrent.images.length - 1;
    fitImage();
}
function fitImage() {
    const s = $('#viewer-stage'), im = $('#viewer-image');
    if (!designCurrent)
        return;
    const p = designCurrent.images[designIndex];
    const w = im.naturalWidth || p.width || 1, h = im.naturalHeight || p.height || 1, scale = Math.min(Math.max(1, s.clientWidth - 24) / w, Math.max(1, s.clientHeight - 12) / h, 1);
    fitW = w * scale;
    fitH = h * scale;
    im.style.width = fitW + 'px';
    im.style.height = fitH + 'px';
    drawZoom();
}
function drawZoom() {
    const s = $('#viewer-stage'), im = $('#viewer-image');
    const mx = Math.max(0, (fitW * zoom - s.clientWidth) / 2), my = Math.max(0, (fitH * zoom - s.clientHeight) / 2);
    panX = Math.max(-mx, Math.min(mx, panX));
    panY = Math.max(-my, Math.min(my, panY));
    im.style.transform = `translate(-50%,-50%) translate(${panX}px,${panY}px) scale(${zoom})`;
    s.classList.toggle('zoomed', zoom > 1.001);
    $('#viewer-percent').textContent = Math.round(zoom * 100) + '%';
    $('[data-viewer="out"]').disabled = zoom <= 1.001;
    $('[data-viewer="in"]').disabled = zoom >= 5;
}
function changeZoom(z, x, y) {
    const s = $('#viewer-stage'), r = s.getBoundingClientRect(), old = zoom;
    zoom = Math.max(1, Math.min(5, z));
    if (x != null) {
        const dx = x - r.left - r.width / 2, dy = y - r.top - r.height / 2;
        panX = dx - (dx - panX) * zoom / old;
        panY = dy - (dy - panY) * zoom / old;
    }
    if (zoom === 1)
        panX = panY = 0;
    drawZoom();
}
function setupViewer() {
    const d = $('#design-viewer'), s = $('#viewer-stage');
    $('[data-viewer="close"]').onclick = () => d.close();
    $('[data-viewer="in"]').onclick = () => changeZoom(zoom * 1.4);
    $('[data-viewer="out"]').onclick = () => changeZoom(zoom / 1.4);
    $('[data-viewer="fit"]').onclick = () => changeZoom(1);
    $('[data-viewer="full"]').onclick = e => {
        const b = e.currentTarget, v = d.classList.toggle('viewer-immersive');
        b.setAttribute('aria-pressed', String(v));
        requestAnimationFrame(fitImage);
    };
    $('[data-viewer="prev"]').onclick = () => setDesignImage(designIndex - 1);
    $('[data-viewer="next"]').onclick = () => setDesignImage(designIndex + 1);
    d.addEventListener('close', () => {
        document.body.style.overflow = '';
        loadToken++;
        $('#viewer-image').removeAttribute('src');
        designCurrent = null;
        activePointers.clear();
        gesture = null;
        designFocus?.focus({ preventScroll: true });
    });
    d.addEventListener('click', e => {
        if (e.target === d)
            d.close();
    });
    d.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            setDesignImage(designIndex + (e.key === 'ArrowRight' ? 1 : -1));
        }
        else if (e.key === '+' || e.key === '=') {
            e.preventDefault();
            changeZoom(zoom * 1.4);
        }
        else if (e.key === '-') {
            e.preventDefault();
            changeZoom(zoom / 1.4);
        }
        else if (e.key === '0') {
            e.preventDefault();
            changeZoom(1);
        }
    });
    s.addEventListener('wheel', e => {
        e.preventDefault();
        changeZoom(zoom * Math.exp(-e.deltaY * .002), e.clientX, e.clientY);
    }, { passive: false });
    s.addEventListener('dblclick', e => changeZoom(zoom > 1.01 ? 1 : 2.5, e.clientX, e.clientY));
    const dist = () => {
        const [a, b] = activePointers.values();
        return Math.hypot(a.x - b.x, a.y - b.y);
    };
    s.addEventListener('pointerdown', e => {
        if (e.button !== 0)
            return;
        s.setPointerCapture(e.pointerId);
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (activePointers.size === 1) {
            gesture = { x: e.clientX, y: e.clientY, px: panX, py: panY, moved: false, pinch: false };
            s.classList.add('dragging');
        }
        else if (activePointers.size === 2) {
            gesture = { pinch: true, d: Math.max(1, dist()), z: zoom, moved: true };
        }
    });
    s.addEventListener('pointermove', e => {
        if (!activePointers.has(e.pointerId) || !gesture)
            return;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (activePointers.size === 2) {
            const [a, b] = activePointers.values();
            changeZoom(gesture.z * dist() / gesture.d, (a.x + b.x) / 2, (a.y + b.y) / 2);
        }
        else if (!gesture.pinch) {
            const dx = e.clientX - gesture.x, dy = e.clientY - gesture.y;
            if (Math.hypot(dx, dy) > 7)
                gesture.moved = true;
            if (zoom > 1) {
                panX = gesture.px + dx;
                panY = gesture.py + dy;
                drawZoom();
            }
        }
    });
    const end = e => {
        if (!activePointers.has(e.pointerId))
            return;
        activePointers.delete(e.pointerId);
        if (activePointers.size)
            return;
        s.classList.remove('dragging');
        if (gesture && !gesture.pinch && e.type === 'pointerup') {
            const dx = e.clientX - gesture.x, dy = e.clientY - gesture.y;
            if (zoom === 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4)
                setDesignImage(designIndex + (dx < 0 ? 1 : -1));
            else if (!gesture.moved && e.pointerType === 'touch') {
                const t = Date.now();
                if (t - lastTap < 300) {
                    changeZoom(zoom > 1.01 ? 1 : 2.5, e.clientX, e.clientY);
                    lastTap = 0;
                }
                else
                    lastTap = t;
            }
        }
        gesture = null;
    };
    s.addEventListener('pointerup', end);
    s.addEventListener('pointercancel', end);
    new ResizeObserver(() => {
        if (d.open)
            fitImage();
    }).observe(s);
}
