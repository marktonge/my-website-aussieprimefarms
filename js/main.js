/* ============================================================
   AUSSIE PRIME FARMS — main.js
   Navigation, animations, counters, forms, quiz, calculator
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Sticky Nav ---- */
  const nav = document.getElementById('main-nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Mobile Menu ---- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });
    // close on link click
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }

  /* ---- Scroll Fade-Up ---- */
  const fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length) {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    fadeEls.forEach(el => observer.observe(el));
  }

  /* ---- Animated Counter ---- */
  function animateCounter(el, target, suffix, duration = 1800) {
    let start = 0;
    const startTime = performance.now();
    const isFloat = String(target).includes('.');
    const update = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      el.textContent = isFloat
        ? current.toFixed(1) + suffix
        : Math.floor(current).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  const statEls = document.querySelectorAll('[data-count]');
  if (statEls.length) {
    const counterObserver = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) {
          const el = e.target;
          animateCounter(el, parseFloat(el.dataset.count), el.dataset.suffix || '');
          counterObserver.unobserve(el);
        }
      }),
      { threshold: 0.5 }
    );
    statEls.forEach(el => counterObserver.observe(el));
  }

  /* ---- FAQ Accordion ---- */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---- Form Submission (generic) ---- */
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const wrap = form.closest('[data-form-wrap]');
      if (wrap) {
        form.style.display = 'none';
        const success = wrap.querySelector('.success-message');
        if (success) success.classList.add('show');
      }
    });
  });

  /* ---- Newsletter / Lead forms (footer + banner) ---- */
  document.querySelectorAll('form[data-email-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.textContent = '✓ Subscribed!'; btn.disabled = true; btn.style.background = '#22c55e'; }
    });
  });

  /* ---- Property filter tabs (invest.html) ---- */
  const filterTabs = document.querySelectorAll('[data-filter-tab]');
  const filterCards = document.querySelectorAll('[data-filter-type]');
  if (filterTabs.length) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const filter = tab.dataset.filterTab;
        filterCards.forEach(card => {
          card.style.display = (filter === 'all' || card.dataset.filterType === filter) ? '' : 'none';
        });
      });
    });
  }

  /* ---- Blog category pills ---- */
  const categoryPills = document.querySelectorAll('.pill[data-category]');
  if (categoryPills.length) {
    categoryPills.forEach(pill => {
      pill.addEventListener('click', () => {
        categoryPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
      });
    });
  }

  /* ---- Returns Calculator (funnel-calculator.html) ---- */
  const calcForm = document.getElementById('calc-form');
  if (calcForm) {
    const amountSlider = document.getElementById('calc-amount');
    const amountDisplay = document.getElementById('calc-amount-display');
    const termSelect = document.getElementById('calc-term');
    const typeSelect = document.getElementById('calc-type');
    const rAnnual = document.getElementById('result-annual');
    const rTotal = document.getElementById('result-total');
    const rPortfolio = document.getElementById('result-portfolio');
    const rLand = document.getElementById('result-land');
    const captureAmount = document.getElementById('capture-amount');

    const rates = { cattle: 0.115, cropping: 0.095, mixed: 0.125 };
    const landRates = { cattle: 0.08, cropping: 0.06, mixed: 0.09 };

    function formatCurrency(n) {
      return '$' + Math.round(n).toLocaleString('en-AU');
    }

    function updateCalc() {
      const amount = parseInt(amountSlider.value);
      const term = parseInt(termSelect.value);
      const type = typeSelect.value;
      const rate = rates[type] || 0.115;
      const landRate = landRates[type] || 0.08;

      amountDisplay.textContent = formatCurrency(amount);
      const annual = amount * rate;
      const total = annual * term;
      const portfolio = amount + total;
      const land = amount * (Math.pow(1 + landRate, term) - 1);

      rAnnual.textContent = formatCurrency(annual);
      rTotal.textContent = formatCurrency(total);
      rPortfolio.textContent = formatCurrency(portfolio);
      rLand.textContent = formatCurrency(land);
      if (captureAmount) captureAmount.value = formatCurrency(amount);
    }

    if (amountSlider) {
      amountSlider.addEventListener('input', updateCalc);
      termSelect.addEventListener('change', updateCalc);
      typeSelect.addEventListener('change', updateCalc);
      updateCalc();
    }
  }

  /* ---- Quiz (funnel-quiz.html) ---- */
  const quizWrap = document.getElementById('quiz-wrap');
  if (quizWrap) {
    let currentStep = 1;
    const totalSteps = 4;
    const answers = {};

    const quizResults = {
      cattle: {
        title: 'Beef Cattle Station Investor',
        desc: 'You prefer strong passive income and long-term land appreciation. Beef cattle stations align perfectly — consistent quarterly returns with growing land values.',
        property: 'Ironbark Station — QLD, 4,200ha',
        return: '11–14% p.a.',
        image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=600'
      },
      cropping: {
        title: 'Cropping & Grains Investor',
        desc: 'You value reliable returns with lower entry points. Australian grain farms offer excellent seasonal income and are ideal for diversified portfolios.',
        property: 'Mallee Gold Farm — VIC, 1,800ha',
        return: '9–12% p.a.',
        image: 'https://images.unsplash.com/photo-1600475133725-d1555aedaeeb?w=600'
      },
      mixed: {
        title: 'Mixed Farming Investor',
        desc: 'You want the best of all worlds — diversified income streams, capital growth, and resilience. Mixed farming properties are the premium choice.',
        property: 'Kimberley Downs — WA, 8,500ha',
        return: '13–16% p.a.',
        image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600'
      }
    };

    function showStep(step) {
      document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
      const el = document.getElementById('quiz-step-' + step);
      if (el) el.classList.add('active');
      const prog = document.getElementById('quiz-progress-fill');
      if (prog) prog.style.width = ((step - 1) / totalSteps * 100) + '%';
    }

    function getResult() {
      const a3 = answers[3] || 'C';
      if (a3 === 'A') return 'cattle';
      if (a3 === 'B') return 'cropping';
      return 'mixed';
    }

    function showResults() {
      document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
      const resultStep = document.getElementById('quiz-step-result');
      if (!resultStep) return;
      resultStep.classList.add('active');

      const prog = document.getElementById('quiz-progress-fill');
      if (prog) prog.style.width = '100%';

      const result = quizResults[getResult()];
      const matchTitle = document.getElementById('result-match-title');
      const matchDesc = document.getElementById('result-match-desc');
      const matchProp = document.getElementById('result-match-property');
      const matchReturn = document.getElementById('result-match-return');
      const matchImg = document.getElementById('result-match-image');
      if (matchTitle) matchTitle.textContent = result.title;
      if (matchDesc) matchDesc.textContent = result.desc;
      if (matchProp) matchProp.textContent = result.property;
      if (matchReturn) matchReturn.textContent = result.return;
      if (matchImg) { matchImg.src = result.image; matchImg.alt = result.title; }
    }

    document.querySelectorAll('.quiz-option').forEach(opt => {
      opt.addEventListener('click', () => {
        const step = parseInt(opt.closest('.quiz-step').dataset.step);
        opt.closest('.quiz-options').querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        answers[step] = opt.dataset.answer;

        setTimeout(() => {
          if (step < totalSteps) {
            currentStep = step + 1;
            showStep(currentStep);
          } else {
            showResults();
          }
        }, 350);
      });
    });

    showStep(1);
  }

  /* ---- Consultation time slots ---- */
  document.querySelectorAll('.time-slot:not(.unavailable)').forEach(slot => {
    slot.addEventListener('click', () => {
      slot.closest('.time-picker').querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
    });
  });

  /* ---- Smooth scroll for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
      }
    });
  });

  /* ---- Highlight active nav link ---- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

});
