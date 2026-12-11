/* RAZHRAN.CV — App | V1.0 */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
let mode = 'personal', bioTimer, toastTimer, routeTimer;
const mobileQuery = matchMedia('(max-width:767px)'), systemDark = matchMedia('(prefers-color-scheme:dark)');
function read(k) {
    try {
        return localStorage.getItem(k);
    }
    catch {
        return null;
    }
}
function write(k, v) {
    try {
        localStorage.setItem(k, v);
    }
    catch {
    }
}
let lang = read('razhran-lang') === 'en' ? 'en' : 'ar', theme = read('razhran-theme') || read('razhran-mobile-theme');
if (!['light', 'dark'].includes(theme))
    theme = null;
const bios = {"ar": {"personal": ["هلا، أنا رائد", "مصمم جرافيك وڤايب كودر هاوٍ، أستمتع بتحويل أفكاري من الصفر إلى واقع متقن، ومن هنا تقدر تتابعني 🙏🏼"], "professional": ["رائد الزهراني", "خريج تقنية هندسة الصيانة الميكانيكية من كلية الجبيل الصناعية، مهتم بالمجالين الصناعي والتقني، وشغوف بالتعلّم المستمر وتطوير مهاراتي وخبراتي العملية."]}, "en": {"personal": ["Hi, I’m Raed", "Graphic designer and hobbyist vibe coder. I enjoy turning ideas into polished creations from scratch. You can follow me here 🙏🏼"], "professional": ["Raed AlZahrani", "Mechanical Maintenance Engineering Technology graduate from Jubail Industrial College, interested in industry and technology, with a passion for continuous learning and developing practical skills."]}};
const tr = (ar, en) => lang === 'en' ? en : ar;
const activeMode = () => mode;
function apply() {
    $$('[data-persona-only]').forEach(e => {
        const m = activeMode();
        e.hidden = e.dataset.personaOnly !== m;
    });
    $$('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $$('[data-theme-choice]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeChoice === (theme || (systemDark.matches ? 'dark' : 'light')))));
    if (theme)
        document.documentElement.dataset.theme = theme;
    else
        delete document.documentElement.dataset.theme;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-ar][data-en]').forEach(e => e.textContent = e.dataset[lang]);
    for (const a of ['aria-label', 'title', 'alt'])
        $$('[data-' + a + '-' + lang + ']').forEach(e => e.setAttribute(a, e.getAttribute('data-' + a + '-' + lang)));
    $$('[data-headline]').forEach(e => {
        let m = activeMode();
        e.textContent = bios[lang][m][0];
        const dot = document.createElement('span');
        dot.textContent = '.';
        e.append(dot);
    });
    $$('[data-bio]').forEach(e => e.textContent = bios[lang][activeMode()][1]);
    const themeButton = $('[data-toggle-theme]'), isDark = (theme || (systemDark.matches ? 'dark' : 'light')) === 'dark';
    $$('[data-toggle-lang]').forEach(langButton => {
        langButton.textContent = lang === 'ar' ? 'EN' : 'AR';
        langButton.lang = lang === 'ar' ? 'en' : 'ar';
        langButton.setAttribute('aria-label', tr('التبديل إلى الإنجليزية', 'Switch to Arabic'));
        langButton.title = tr('English', 'العربية');
    });
    themeButton.querySelector('.theme-moon').toggleAttribute('hidden', isDark);
    themeButton.querySelector('.theme-sun').toggleAttribute('hidden', !isDark);
    themeButton.setAttribute('aria-label', isDark ? tr('تفعيل المظهر الفاتح', 'Switch to light mode') : tr('تفعيل المظهر الداكن', 'Switch to dark mode'));
    themeButton.title = themeButton.getAttribute('aria-label');
    renderProjects();
    renderDesigns();
    renderCredentials();
    archiveSync();
    updateTitle();
}
;
function updateTitle() {
    const r = document.documentElement.dataset.page || 'home';
    const name = tr('رائد الزهراني', 'Raed AlZahrani');
    document.title = r === 'home' ? name : document.getElementById(r).querySelector('h1').textContent + ' — ' + name;
}
function setMode(m) {
    if (m === mode)
        return;
    mode = m;
    apply();
}
$$('[data-mode]').forEach(b => b.onclick = () => setMode(b.dataset.mode));
$$('[data-lang]').forEach(b => b.onclick = () => {
    lang = b.dataset.lang;
    write('razhran-lang', lang);
    apply();
});
$$('[data-theme-choice]').forEach(b => b.onclick = () => {
    theme = b.dataset.themeChoice;
    write('razhran-theme', theme);
    apply();
});
$$('[data-toggle-lang]').forEach(b => b.onclick = () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    write('razhran-lang', lang);
    apply();
});
$('[data-toggle-theme]').onclick = () => {
    theme = (theme || (systemDark.matches ? 'dark' : 'light')) === 'dark' ? 'light' : 'dark';
    write('razhran-theme', theme);
    apply();
};
window.addEventListener('storage', e => {
    if (e.key === 'razhran-theme') {
        theme = ['light', 'dark'].includes(e.newValue) ? e.newValue : null;
        apply();
    }
});
mobileQuery.addEventListener('change', apply);
systemDark.addEventListener('change', apply);
setupViewer();
$('#design-more').onclick = () => {
    designLimit += 12;
    renderDesigns();
};
apply();
const dlg = $('#contact');
$$('[data-contact]').forEach(b => b.onclick = () => dlg.showModal());
$('[data-close]').onclick = () => dlg.close();
dlg.addEventListener('click', e => {
    if (e.target === dlg)
        dlg.close();
});
function toast(s) {
    const el = $('.toast');
    el.textContent = s;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2000);
}
async function copy(s) {
    try {
        await navigator.clipboard.writeText(s);
    }
    catch {
        const e = document.createElement('textarea');
        e.value = s;
        (dlg.open ? dlg : document.body).append(e);
        e.select();
        let ok = false;
        try {
            ok = document.execCommand('copy');
        }
        catch {
        }
        e.remove();
        if (!ok) {
            toast(tr('تعذر النسخ', 'Could not copy'));
            return;
        }
    }
    toast(tr('تم النسخ', 'Copied'));
}
$$('[data-copy]').forEach(b => b.onclick = () => copy(b.dataset.copy));
$$('[data-share]').forEach(b => b.onclick = async () => {
    const url = 'https://razhran.cv/';
    if (navigator.share) {
        try {
            await navigator.share({ title: tr('رائد الزهراني', 'Raed AlZahrani'), url });
            return;
        }
        catch (e) {
            if (e.name === 'AbortError')
                return;
        }
    }
    copy(url);
});
$('[data-save]').onclick = () => {
    const text = ['BEGIN:VCARD', 'VERSION:3.0', 'FN:Raed AlZahrani', 'N:AlZahrani;Raed;;;', 'EMAIL;TYPE=INTERNET:' + (activeMode() === 'personal' ? 'rudyzhrani@gmail.com' : 'iRazhran@gmail.com'), ...(activeMode() === 'professional' ? ['TEL;TYPE=CELL:+966503502885'] : []), 'URL:https://razhran.cv/', 'END:VCARD'].join('\r\n') + '\r\n';
    const url = URL.createObjectURL(new Blob([text], { type: 'text/vcard;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Raed-AlZahrani.vcf';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
};
function route() {
    const key = location.hash.slice(1);
    const direct = new URLSearchParams(location.search).get('code');
    const r = key === 'other' ? 'archive' : ['projects', 'designs', 'certificates', 'archive'].includes(key) ? key : !key && direct ? 'archive' : 'home';
    $$('main>section').forEach(e => e.hidden = e.id !== r);
    const el = document.getElementById(r);
    el.classList.remove('page-enter');
    void el.offsetWidth;
    el.classList.add('page-enter');
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.documentElement.dataset.page = r;
    archiveRoute(r, direct);
    updateTitle();
}
window.addEventListener('hashchange', route);
route();
$$('.folder').forEach(f => {
    f.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion:reduce)').matches)
            return;
        const r = f.getBoundingClientRect();
        f.style.setProperty('--rx', ((.5 - (e.clientY - r.top) / r.height) * 12) + 'deg');
        f.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 14) + 'deg');
    });
    f.addEventListener('pointerleave', () => {
        f.style.setProperty('--rx', '0deg');
        f.style.setProperty('--ry', '0deg');
    });
    f.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || matchMedia('(prefers-reduced-motion:reduce)').matches)
            return;
        e.preventDefault();
        clearTimeout(routeTimer);
        $$('.folder.opening').forEach(x => x.classList.remove('opening'));
        f.classList.add('opening');
        routeTimer = setTimeout(() => {
            location.hash = f.hash;
            f.classList.remove('opening');
        }, 180);
    });
});
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    }), { threshold: .12 });
    $$('.reveal').forEach(e => observer.observe(e));
}
else
    $$('.reveal').forEach(e => e.classList.add('visible'));
