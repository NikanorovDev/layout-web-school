

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

function closeMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
}


const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .stagger').forEach(el => io.observe(el));


document.querySelectorAll('.course-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
        card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });
});


function animateCount(el, target, duration = 1600) {
    const isSmall = target < 200;
    let start = null;
    const suffix = el.parentElement.nextElementSibling?.textContent.includes('%') ? '+' : '+';

    function step(ts) {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target) + (progress >= 1 ? (isSmall ? '' : '+') : '');
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target + (target >= 100 ? '+' : '%');
    }
    requestAnimationFrame(step);
}

const statIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            document.querySelectorAll('[data-count]').forEach(el => {
                animateCount(el, +el.dataset.count);
            });
            statIO.disconnect();
        }
    });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.hero-stats');
if (statsEl) statIO.observe(statsEl);


window.addEventListener('scroll', () => {
    document.querySelector('header').style.background =
        window.scrollY > 20 ? 'rgba(8,11,16,.92)' : 'rgba(8,11,16,.75)';
});
