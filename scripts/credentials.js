/* RAZHRAN.CV — Credentials | V1.0 */
function cvSection(title, path) {
    const section = make('section', 'cv-section'), h = make('h3');
    h.append(designIcon(path), document.createTextNode(title));
    section.append(h);
    return section;
}
function cvEntry(e) {
    const article = make('article', 'cv-entry'), head = make('div', 'cv-entry-head');
    head.append(make('h4', '', localized(e.title)));
    if (e.date)
        head.append(make('time', '', localized(e.date)));
    article.append(head);
    if (e.org)
        article.append(make('p', 'cv-org', localized(e.org)));
    if (e.description)
        article.append(make('p', 'cv-description', localized(e.description)));
    return article;
}
function cvPills(items) {
    const p = make('div', 'cv-pills');
    items.forEach(v => p.append(make('span', 'cv-pill', localized(v))));
    return p;
}
function cvCard(c) {
    const card = make('article', 'cv-card'), cover = make('div', 'cv-cover');
    cover.dataset.style = c.style;
    cover.setAttribute('aria-hidden', 'true');
    const paper = make('div', 'cv-paper');
    paper.append(make('span', 'cv-paper-issuer', localized(c.issuer)), make('b', '', tr('شهادة', 'Certificate')), make('span', 'cv-paper-line'), designIcon('M12 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12M8 13l-2 9 6-4 6 4-2-9'));
    cover.append(paper);
    const body = make('div', 'cv-card-body');
    body.append(make('time', '', localized(c.date)), make('h3', '', localized(c.title)), make('p', 'cv-issuer', localized(c.issuer)), make('p', '', localized(c.description)));
    card.append(cover, body);
    return card;
}
function renderCredentials() {
    const root = $('#cv-content'), data = window.CREDENTIALS;
    if (!root || !data)
        return;
    const personal = activeMode() === 'personal';
    root.classList.toggle('cv-personal', personal);
    root.replaceChildren();
    const intro = make('div', 'cv-intro'), copy = make('div'), sw = make('div', 'switch');
    sw.setAttribute('role', 'group');
    sw.setAttribute('aria-label', tr('نوع النبذة', 'Profile type'));
    for (const [key, label] of [['personal', tr('شخصي', 'Personal')], ['professional', tr('مهني', 'Professional')]]) {
        const b = make('button', '', label);
        b.type = 'button';
        b.setAttribute('aria-pressed', String(mode === key));
        b.onclick = () => {
            setMode(key);
            root.querySelector('.switch button[aria-pressed=true]')?.focus({ preventScroll: true });
        };
        sw.append(b);
    }
    copy.append(sw, make('h2', '', localized(data.name)), make('p', 'cv-role', personal ? tr('التصميم والتجارب الرقمية', 'Design & digital experiences') : localized(data.role)), make('p', 'cv-summary', localized(personal ? data.creativeSummary : data.summary)));
    const stats = make('div', 'cv-stats');
    const statlist = personal ? [['42', tr('ساعة تطوعية', 'Volunteer hours')], ['7', tr('ساعات دورات التصميم', 'Design course hours')]] : [['15', tr('أسبوع تدريب تعاوني', 'Weeks of co-op training')], ['42', tr('ساعة تطوعية', 'Volunteer hours')], ['2026', tr('سنة التخرج', 'Graduation year')], ['3', tr('لغات', 'Languages')]];
    for (const [number, label] of statlist) {
        const stat = make('div', 'cv-stat');
        stat.append(make('strong', '', number), make('small', '', label));
        stats.append(stat);
    }
    intro.append(copy, stats);
    root.append(intro);
    const layout = make('div', 'cv-layout'), main = make('div', 'cv-stack'), side = make('div', 'cv-stack');
    if (!personal) {
        const exp = cvSection(tr('الخبرة الصناعية', 'Industrial experience'), 'M3 21h18M4 21V8l7-4v17M11 12l9-4v13M7 11v1m0 3v1m8-2v1m2 2v1');
        const entry = cvEntry(data.training), tasks = make('ul', 'cv-tasks');
        data.training.tasks.forEach(t => tasks.append(make('li', '', localized(t))));
        entry.append(tasks);
        exp.append(entry);
        main.append(exp);
        const edu = cvSection(tr('التعليم', 'Education'), 'm2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6M22 9v7');
        const education = cvEntry(data.education);
        education.append(make('p', 'cv-description', tr('المقررات ذات الصلة', 'Relevant coursework')), cvPills(data.education.courses));
        edu.append(education);
        main.append(edu);
        const academic = cvSection(tr('مشروع التخرج', 'Graduation project'), 'M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M8 15h8');
        const panel = make('article', 'cv-project');
        panel.append(make('h4', '', localized(data.academic.title)), make('p', 'cv-description', localized(data.academic.description)));
        academic.append(panel);
        main.append(academic);
        const skills = cvSection(tr('المهارات التقنية', 'Technical skills'), 'M14 6l4-4 4 4-4 4M10 8l6 6-7 7-6-6 7-7Z');
        for (const g of data.skills) {
            const el = make('div', 'cv-skill');
            el.append(make('h4', '', localized(g.title)), cvPills(g.items));
            skills.append(el);
        }
        side.append(skills);
        const languages = cvSection(tr('اللغات', 'Languages'), 'M3 5h13M9 3v2m4 0c0 6-4 10-9 13m2-9c1 3 4 6 7 8m1 4 4-11 4 11m-7-3h6');
        data.languages.forEach(l => {
            const e = make('div', 'cv-lang');
            e.append(make('span', '', localized(l.name)), make('span', '', localized(l.level)));
            languages.append(e);
        });
        side.append(languages);
    }
    const lead = cvSection(tr(personal ? 'المبادرات والتصميم' : 'القيادة والخبرة الإضافية', personal ? 'Initiatives & design' : 'Leadership & additional experience'), 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M19 8v6m-3-3h6');
    data.leadership.forEach(e => lead.append(cvEntry(e)));
    (personal ? main : side).append(lead);
    layout.append(main);
    if (!personal)
        layout.append(side);
    root.append(layout);
    const cert = make('section', 'cv-credentials'), h = make('h2');
    h.append(designIcon('M5 3h14v15H5zM9 7h6m-6 4h6m-3 7v4m-3-1 3-2 3 2'), document.createTextNode(tr('الشهادات والدورات', 'Certificates & courses')));
    cert.append(h, make('p', '', tr('مختارات من المؤهلات والإنجازات والدورات التدريبية.', 'A selection of qualifications, achievements and training courses.')));
    const cards = make('div', 'cv-cards');
    data.certificates.filter(c => !personal || c.personal).forEach(c => cards.append(cvCard(c)));
    cert.append(cards, make('p', 'cv-original-note', tr('الأغلفة توضيحية فقط. الوثائق الأصلية متوفرة عند الطلب.', 'Illustrative covers only. Original documents are available upon request.')));
    root.append(cert);
}
