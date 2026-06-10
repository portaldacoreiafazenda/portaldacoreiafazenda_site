/**
 * PORTAL DA COREIA — script.js v3
 * 1. Jogakbo generator (faixa de tecido coreano)
 * 2. Header scroll
 * 3. Mobile nav
 * 4. Reveal on scroll
 * 5. Contact form
 */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. JOGAKBO ──────────────────────────────────────────
  // Paleta fiel ao jogakbo dos PDFs: tons pastéis coreanos
  const palette = [
    '#E8C8B8','#C8D8C8','#D8C8E0','#E0D8B8','#C8D8E0',
    '#E0C8C8','#D8E0C8','#E8D8C0','#C8C8D8','#E0D0C0',
    '#C8E0D8','#D8D0E0','#E8D8D0','#D0E0C8','#C8D0E8',
    '#E0C8D8','#D8E8C8','#C8D8D0','#E8C8D8','#D0C8E0',
    '#DCCAAA','#AABCAA','#C4AACC','#CCC4AA','#AAACC4',
  ];

  function buildJogakbo(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = '';
    const total = 28 * 3;
    for (let i = 0; i < total; i++) {
      const cell = document.createElement('div');
      cell.className = 'jc';
      const ci = (i + Math.floor(i / 3) * 5 + Math.floor(i / 9) * 11) % palette.length;
      const op = 0.58 + (((i * 7 + 3) % 20) / 20) * 0.35;
      cell.style.background = palette[ci];
      cell.style.opacity = op.toFixed(2);
      el.appendChild(cell);
    }
  }

  ['heroJogakbo','ctaJogakbo','menuJogakbo','contactJogakbo'].forEach(buildJogakbo);

  // ── 2. HEADER SCROLL ────────────────────────────────────
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 55);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── 3. MOBILE NAV ───────────────────────────────────────
  const toggle   = document.getElementById('navToggle');
  const navMob   = document.getElementById('navMobile');
  const navClose = document.getElementById('navClose');

  if (toggle && navMob) {
    toggle.addEventListener('click', () => {
      navMob.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }
  const closeNav = () => {
    navMob?.classList.remove('open');
    document.body.style.overflow = '';
  };
  navClose?.addEventListener('click', closeNav);
  navMob?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));

  // ── 4. REVEAL ON SCROLL ─────────────────────────────────
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });
    reveals.forEach(el => io.observe(el));
  }

  // ── 5. CONTACT FORM ─────────────────────────────────────
  const form      = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formMsg   = document.getElementById('formMsg');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const nome     = (form.querySelector('#nome')?.value     || '').trim();
      const email    = (form.querySelector('#email')?.value    || '').trim();
      const mensagem = (form.querySelector('#mensagem')?.value || '').trim();

      if (!nome || !email || !mensagem) { setMsg('Preencha todos os campos obrigatórios.', 'err'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMsg('E-mail inválido.', 'err'); return; }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando…';
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enviar Mensagem';
        setMsg('✓ Mensagem enviada! Entraremos em contato em breve.', 'ok');
        form.reset();
      }, 1300);
    });
    function setMsg(t, type) {
      if (!formMsg) return;
      formMsg.textContent = t;
      formMsg.style.color = type === 'ok' ? 'var(--teal)' : 'var(--orange)';
      formMsg.style.fontWeight = '500';
    }
  }

  // ── 6. SMOOTH ANCHOR SCROLL ─────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.getElementById(a.getAttribute('href').slice(1));
      if (target) {
        e.preventDefault();
        const offset = (header?.offsetHeight || 70) + 20;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
      }
    });
  });

});
