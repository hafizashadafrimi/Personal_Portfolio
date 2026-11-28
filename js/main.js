
(function () {

  // ==============================
  // NAVIGATION
  // ==============================

  const nav = document.getElementById('nav');
  const navHam = document.getElementById('navHam');
  const mobileMenu = document.getElementById('mobileMenu');

  const subpage = document.body.classList.contains('subpage');

  function syncNav() {
    if (!nav) return;

    nav.classList.toggle(
      'solid',
      subpage || window.scrollY > 40
    );
  }

  syncNav();

  window.addEventListener('scroll', syncNav, {
    passive: true
  });


  // ==============================
  // MOBILE MENU
  // ==============================

  if (navHam && mobileMenu) {

    navHam.addEventListener('click', function () {

      this.classList.toggle('open');

      mobileMenu.classList.toggle('open');

      document.body.style.overflow =
        mobileMenu.classList.contains('open')
          ? 'hidden'
          : '';

    });

    mobileMenu.querySelectorAll('a').forEach(function (a) {

      a.addEventListener('click', function () {

        navHam.classList.remove('open');

        mobileMenu.classList.remove('open');

        document.body.style.overflow = '';

      });

    });

  }


  // ==============================
  // SMOOTH SCROLL
  // ==============================

  document.querySelectorAll('a[href^="#"]').forEach(function (a) {

    a.addEventListener('click', function (e) {

      const id = a.getAttribute('href');

      if (!id || id === '#') return;

      const target = document.querySelector(id);

      if (!target) return;

      e.preventDefault();

      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    });

  });


  // ==============================
  // REDUCED MOTION
  // ==============================

  const reduce = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;


  // ==============================
  // REVEAL ANIMATION
  // ==============================

  if (reduce) {

    document.querySelectorAll('.rv').forEach(function (el) {
      el.classList.add('in');
    });

  } else {

    const revObs = new IntersectionObserver(function (entries) {

      entries.forEach(function (e) {

        if (e.isIntersecting) {
          e.target.classList.add('in');
        }

      });

    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.rv').forEach(function (el, i) {

      el.style.transitionDelay =
        (i % 4) * 0.08 + 's';

      revObs.observe(el);

    });

  }


  // ==============================
  // SCORECARD ANIMATION
  // ==============================

  document.querySelectorAll('.scorecard').forEach(function (card) {

    const obs = new IntersectionObserver(function (entries) {

      entries.forEach(function (e) {

        if (!e.isIntersecting) return;

        card.querySelectorAll('.acc-bar-fill').forEach(function (bar) {

          bar.style.width =
            (parseFloat(bar.dataset.w) || 0) + '%';

        });

        card.querySelectorAll('.acc-val b').forEach(function (el) {

          const target =
            parseFloat(el.dataset.target) || 0;

          const decimals =
            (el.dataset.target || '').indexOf('.') >= 0 ? 2 : 0;

          if (reduce) {

            el.textContent = decimals
              ? target.toFixed(decimals)
              : String(target);

            return;

          }

          const start = performance.now();

          function frame(now) {

            const t = Math.min(
              1,
              (now - start) / 1200
            );

            const eased = 1 - Math.pow(1 - t, 3);

            const val = target * eased;

            el.textContent = decimals
              ? val.toFixed(decimals)
              : String(Math.round(val));

            if (t < 1) {
              requestAnimationFrame(frame);
            } else {
              el.textContent = decimals
                ? target.toFixed(decimals)
                : String(target);
            }

          }

          requestAnimationFrame(frame);

        });

        obs.disconnect();

      });

    }, {
      threshold: 0.25
    });

    obs.observe(card);

  });


  // ==============================
  // RESEARCH MODEL ANIMATION
  // ==============================

  document.querySelectorAll('.research-models-row').forEach(function (row) {

    const obs = new IntersectionObserver(function (entries) {

      entries.forEach(function (e) {

        if (!e.isIntersecting) return;

        row.querySelectorAll('.acc-fill').forEach(function (bar) {

          bar.style.width =
            (parseFloat(bar.dataset.w) || 0) + '%';

        });

        obs.disconnect();

      });

    }, {
      threshold: 0.3
    });

    obs.observe(row);

  });


  // ==============================
  // PROJECT COUNTER
  // ==============================

  const countEl = document.getElementById('proj-count');

  if (countEl) {

    const target = parseInt(
      countEl.dataset.target || '10',
      10
    );

    const obs = new IntersectionObserver(function (entries) {

      entries.forEach(function (e) {

        if (!e.isIntersecting) return;

        if (reduce) {

          countEl.innerHTML = target + '<em>+</em>';

        } else {

          let c = 0;

          const iv = setInterval(function () {

            c += 1;

            countEl.innerHTML = c + '<em>+</em>';

            if (c >= target) {
              clearInterval(iv);
            }

          }, 80);

        }

        obs.disconnect();

      });

    }, {
      threshold: 0.4
    });

    obs.observe(countEl);

  }


  // ==============================
  // PROJECT FILTER
  // ==============================

  document.querySelectorAll('.pf-btn').forEach(function (btn) {

    btn.addEventListener('click', function () {

      document.querySelectorAll('.pf-btn').forEach(function (b) {

        b.classList.remove('active');

      });

      btn.classList.add('active');

      const f = btn.dataset.filter;

      document.querySelectorAll('.proj-row[data-cat]').forEach(function (row) {

        const cats = (row.dataset.cat || '').split(/\s+/);

        row.style.display =
          (f === 'all' || cats.indexOf(f) !== -1)
            ? ''
            : 'none';

      });

    });

  });


  // ==============================
  // HERO CARD MOUSE ANIMATION
  // ==============================

  (function () {

    const heroR = document.querySelector('#home .hero-r');

    const card = document.querySelector('#home .hero-card');

    if (!heroR || !card || reduce) return;

    if (window.matchMedia('(max-width: 1100px)').matches) return;

    heroR.addEventListener('mousemove', function (e) {

      const r = heroR.getBoundingClientRect();

      const x =
        ((e.clientX - r.left) / r.width - 0.5) * 10;

      const y =
        ((e.clientY - r.top) / r.height - 0.5) * -8;

      card.style.transform =
        'rotateY(' + x + 'deg) rotateX(' + y + 'deg)';

    });

    heroR.addEventListener('mouseleave', function () {

      card.style.transform = '';

    });

  })();


  // ==============================
  // TYPING ANIMATION
  // ==============================

  (function () {

    const el = document.getElementById('typeEl');

    if (!el) return;

    const roles = [
      'Flutter Developer',
      'Android & iOS',
      'Firebase & REST',
      'ML Researcher'
    ];

    let ri = 0;
    let ci = 0;
    let deleting = false;

    function type() {

      const word = roles[ri];

      const shown = deleting
        ? word.substring(0, ci - 1)
        : word.substring(0, ci + 1);

      el.innerHTML =
        '<span class="rb">&gt;</span>' +
        shown +
        '<span class="type-cursor"></span>';

      if (!deleting) {
        ci += 1;
      } else {
        ci -= 1;
      }

      let delay = deleting ? 42 : 100;

      if (!deleting && ci === word.length) {

        delay = 2000;
        deleting = true;

      } else if (deleting && ci === 0) {

        deleting = false;

        ri = (ri + 1) % roles.length;

        delay = 320;

      }

      setTimeout(type, delay);

    }

    type();

  })();


  // ==============================
  // CONTACT FORM
  // ==============================

  const form = document.getElementById('contactForm');

  if (form) {

    form.addEventListener('submit', function (e) {

      e.preventDefault();

      const error = document.getElementById('formError');

      error.textContent = '';

      // Validate required fields
      if (!form.reportValidity()) return;

      // Get selected focus areas
      const checks = form.querySelectorAll(
        'input[name="focus"]:checked'
      );

      if (!checks.length) {

        error.textContent =
          'Choose at least one focus area.';

        return;

      }

      // Get form values
      const name = document.getElementById('f-name').value.trim();

      const email = document.getElementById('f-email').value.trim();

      const aboutInput = form.querySelector(
        'input[name="about"]:checked'
      );

      if (!aboutInput) return;

      const about = aboutInput.value;

      const timeline =
        document.getElementById('f-timeline').value;

      const focus = Array.from(checks)
        .map(function (c) {
          return c.value;
        })
        .join(', ');

      const msg =
        document.getElementById('f-msg').value.trim();


      // Email subject
      const subject = encodeURIComponent(
        'Portfolio Contact - ' + name
      );


      // Email message body
      const body = encodeURIComponent(

        'Hello Rimi,\n\n' +

        'Name: ' + name + '\n' +

        'Email: ' + email + '\n' +

        'About: ' + about + '\n' +

        'Focus: ' + focus + '\n' +

        'Timeline: ' + timeline + '\n\n' +

        'Message:\n' + msg

      );


      // YOUR EMAIL ADDRESS
      const yourEmail = 'YOUR_EMAIL@gmail.com';


      // Create mailto link
      const mailtoLink =
        'mailto:' + yourEmail +
        '?subject=' + subject +
        '&body=' + body;


      // Open email application
      window.location.href = mailtoLink;

    });

  }


  // ==============================
  // TOAST NOTIFICATION
  // ==============================

  function showToast(msg) {

    const t = document.createElement('div');

    t.className = 'toast';

    t.textContent = msg;

    document.body.appendChild(t);

    requestAnimationFrame(function () {

      requestAnimationFrame(function () {

        t.classList.add('show');

      });

    });

    setTimeout(function () {

      t.classList.remove('show');

      setTimeout(function () {

        t.remove();

      }, 400);

    }, 5200);

  }

})();
