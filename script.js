document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.classList.toggle('nav-open');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.classList.remove('nav-open');
        });
    });

    const sections = document.querySelectorAll('section[id]');
    function highlightNavLink() {
        const scrollY = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop, h = section.offsetHeight, id = section.getAttribute('id');
            if (scrollY >= top && scrollY < top + h) {
                document.querySelectorAll('.nav-link').forEach(l => {
                    l.classList.remove('active');
                    if (l.getAttribute('href') === '#' + id) l.classList.add('active');
                });
            }
        });
    }
    window.addEventListener('scroll', highlightNavLink);

    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function(e) {
            e.preventDefault();
            const t = document.querySelector(this.getAttribute('href'));
            if (t) window.scrollTo({ top: t.offsetTop - 80, behavior: 'smooth' });
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => entry.target.classList.add('animated'), parseInt(delay));
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

    const counterObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target, countTo = parseInt(el.dataset.count);
                let count = 0;
                const interval = setInterval(() => {
                    count++;
                    el.textContent = count;
                    if (count >= countTo) { clearInterval(interval); el.textContent = countTo; }
                }, 1500 / countTo);
                counterObs.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    document.querySelectorAll('.stat-number[data-count]').forEach(el => counterObs.observe(el));

    if (window.matchMedia('(pointer: fine)').matches) {
        const glow = document.createElement('div');
        glow.classList.add('cursor-glow');
        document.body.appendChild(glow);
        document.addEventListener('mousemove', (e) => {
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
        });
    }

    window.addEventListener('scroll', () => {
        document.querySelectorAll('.orb').forEach((orb, i) => {
            orb.style.transform = 'translateY(' + (window.scrollY * (i + 1) * 0.03) + 'px)';
        });
    });

    const codeBody = document.querySelector('.code-window-body code');
    if (codeBody) {
        const cursor = document.createElement('span');
        cursor.classList.add('code-cursor');
        cursor.textContent = '|';
        codeBody.appendChild(cursor);
    }
});
