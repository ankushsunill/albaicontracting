/* ═══════════════════════════════════════
   LOADER
═══════════════════════════════════════ */
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
        initReveal();
        initCounters();
    }, 2200);
});

/* ═══════════════════════════════════════
   NAVIGATION
═══════════════════════════════════════ */
let currentPage = 'home';

function navigateTo(page) {
    if (page === currentPage) return;
    const leaving = document.getElementById('page-' + currentPage);
    const entering = document.getElementById('page-' + page);
    leaving.style.opacity = '1';
    leaving.style.transition = 'opacity 0.35s ease';
    leaving.style.opacity = '0';
    setTimeout(() => {
        leaving.classList.remove('active');
        leaving.style.opacity = '';
        leaving.style.transition = '';
        entering.classList.add('active');
        entering.style.opacity = '0';
        entering.style.transition = 'opacity 0.35s ease';
        window.scrollTo({ top: 0, behavior: 'instant' });
        setTimeout(() => {
            entering.style.opacity = '1';
            setTimeout(() => { entering.style.opacity = ''; entering.style.transition = ''; }, 400);
        }, 20);
        currentPage = page;
        updateNavLinks(page);
        initReveal();
        initCounters();
    }, 350);
}

function updateNavLinks(page) {
    document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
        a.classList.toggle('active', a.dataset.page === page);
    });
}

/* ═══════════════════════════════════════
   NAVBAR SCROLL
═══════════════════════════════════════ */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ═══════════════════════════════════════
   HAMBURGER
═══════════════════════════════════════ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
});
function closeMobile() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
}

/* ═══════════════════════════════════════
   THEME TOGGLE — light default
═══════════════════════════════════════ */
let isDark = false;
document.getElementById('themeBtn').addEventListener('click', () => {
    isDark = !isDark;
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    document.getElementById('themeIcon').textContent = isDark ? '☀' : '☾';
});

/* ═══════════════════════════════════════
   SCROLL REVEAL
═══════════════════════════════════════ */
function initReveal() {
    const els = document.querySelectorAll('#page-' + currentPage + ' .rv, #page-' + currentPage + ' .rv-l, #page-' + currentPage + ' .rv-r');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    els.forEach(el => { el.classList.remove('in'); obs.observe(el); });
}

/* ═══════════════════════════════════════
   COUNTER ANIMATION
═══════════════════════════════════════ */
function initCounters() {
    const counters = document.querySelectorAll('#page-' + currentPage + ' [data-count]');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { animateCount(e.target); obs.unobserve(e.target); } });
    }, { threshold: 0.4 });
    counters.forEach(c => obs.observe(c));
}
function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const dur = 1600;
    const start = performance.now();
    const step = now => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target;
    };
    requestAnimationFrame(step);
}

/* ═══════════════════════════════════════
   DRAG SCROLL
═══════════════════════════════════════ */
function initDragScroll(el) {
    if (!el) return;
    let isDown = false, startX, scrollLeft;
    el.addEventListener('mousedown', e => { isDown = true; el.style.cursor = 'grabbing'; startX = e.pageX - el.offsetLeft; scrollLeft = el.scrollLeft; });
    el.addEventListener('mouseleave', () => { isDown = false; el.style.cursor = 'grab'; });
    el.addEventListener('mouseup', () => { isDown = false; el.style.cursor = 'grab'; });
    el.addEventListener('mousemove', e => { if (!isDown) return; e.preventDefault(); const x = e.pageX - el.offsetLeft; el.scrollLeft = scrollLeft - (x - startX) * 1.6; });
    let tx = 0, tsl = 0;
    el.addEventListener('touchstart', e => { tx = e.touches[0].pageX; tsl = el.scrollLeft; }, { passive: true });
    el.addEventListener('touchmove', e => { el.scrollLeft = tsl - (e.touches[0].pageX - tx); }, { passive: true });
}
initDragScroll(document.getElementById('projScroll'));

/* ═══════════════════════════════════════
   PROJECT FILTER
═══════════════════════════════════════ */
document.getElementById('projectsFilter').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.proj-item').forEach(item => {
        const show = filter === 'all' || item.dataset.cat === filter;
        item.style.transition = 'opacity 0.4s, transform 0.4s';
        item.style.opacity = show ? '1' : '0.15';
        item.style.transform = show ? '' : 'scale(0.95)';
    });
});

/* ═══════════════════════════════════════
   CONTACT FORM
═══════════════════════════════════════ */
function submitForm() {
    const name = document.getElementById('fName').value;
    const email = document.getElementById('fEmail').value;
    if (!name || !email) return;
    const btn = document.querySelector('.form-submit');
    btn.textContent = 'Sending…'; btn.style.opacity = '0.7'; btn.disabled = true;
    setTimeout(() => {
        document.getElementById('contactFormBox').style.display = 'none';
        document.getElementById('formSuccess').classList.add('show');
    }, 1400);
}

/* ═══════════════════════════════════════
   CUSTOM CURSOR
═══════════════════════════════════════ */
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let mx = -100, my = -100, rx = -100, ry = -100;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animCursor() {
    rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animCursor);
}
animCursor();
document.querySelectorAll('a,button,.svc-card,.proj-card,.proj-item,.testi-card').forEach(el => {
    el.addEventListener('mouseenter', () => { ring.style.width = '60px'; ring.style.height = '60px'; ring.style.borderColor = 'rgba(184,147,90,0.6)'; });
    el.addEventListener('mouseleave', () => { ring.style.width = '36px'; ring.style.height = '36px'; ring.style.borderColor = 'rgba(184,147,90,0.4)'; });
});

/* ═══════════════════════════════════════
   PARALLAX HERO
═══════════════════════════════════════ */
window.addEventListener('scroll', () => {
    const img = document.querySelector('#page-' + currentPage + ' .hero-media img');
    if (img && window.scrollY < window.innerHeight) {
        img.style.transform = `scale(1) translateY(${window.scrollY * 0.2}px)`;
    }
}, { passive: true });

/* Init */
initReveal();
initCounters();
