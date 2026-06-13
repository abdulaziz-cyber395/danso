
  // === NAVBAR ===
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    document.getElementById('back-to-top').classList.toggle('visible', window.scrollY > 400);
  });

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.querySelectorAll('span')[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(5px,5px)' : '';
    navToggle.querySelectorAll('span')[1].style.opacity = navLinks.classList.contains('open') ? '0' : '';
    navToggle.querySelectorAll('span')[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(5px,-5px)' : '';
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  // === REVEAL ON SCROLL ===
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger').forEach(el => io.observe(el));

  // === LIGHTBOX ===
  function openLightbox(el) {
    const img = el.querySelector('img');
    if (!img) return;
    document.getElementById('lightbox-img').src = img.src;
    document.getElementById('lightbox-img').alt = img.alt;
    document.getElementById('lightbox-caption').textContent = el.getAttribute('data-caption') || '';
    document.getElementById('lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
  document.getElementById('lightbox').addEventListener('click', function(e) {
    if (e.target === this) closeLightbox();
  });
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);

  // === DONATION AMOUNT ===
  function selectAmount(btn, val) {
    document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (val !== 'Custom') {
      document.getElementById('donationAmount').value = val.replace('GHS ','');
    } else {
      document.getElementById('donationAmount').focus();
    }
  }

  // === FORM HANDLERS ===
  function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
    }, 4000);
  }

  function handleDonation() {
    const amt = document.getElementById('donationAmount').value;
    showToast('Thank you! Your GHS ' + amt + ' donation is being processed.');
  }

  function handleContact() {
    showToast('Message sent! We will respond within 24 hours.');
  }

  // === BACK TO TOP ===
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // === COUNTER ANIMATION ===
  function animateCounter(el, target, suffix) {
    let start = 0;
    const step = Math.ceil(target / 50);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      el.innerHTML = start + '<span>' + suffix + '</span>';
      if (start >= target) clearInterval(timer);
    }, 30);
  }

  // Animate stat numbers when visible
  const statIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const nums = e.target.querySelectorAll('.stat-num');
        nums.forEach(n => {
          const text = n.textContent;
          const num = parseInt(text);
          const suffix = text.includes('+') ? '+' : '';
          if (!isNaN(num)) animateCounter(n, num, suffix);
        });
        statIO.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.stats-row').forEach(el => statIO.observe(el));
