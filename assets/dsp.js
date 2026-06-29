(function(){
  // Mobile nav
  var burger = document.getElementById('dspBurger');
  var nav = document.getElementById('dspNav');
  if (burger && nav) {
    burger.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function(e){
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  // Language menu
  var langBtn = document.getElementById('dspLangBtn');
  var langMenu = document.getElementById('dspLangMenu');
  var langLabel = document.getElementById('dspLangLabel');
  if (langBtn && langMenu) {
    langBtn.addEventListener('click', function(e){
      e.stopPropagation();
      var open = langMenu.classList.toggle('open');
      langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    langMenu.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click', function(){
        if (langLabel) langLabel.textContent = b.getAttribute('data-lang');
        langMenu.classList.remove('open');
        langBtn.setAttribute('aria-expanded','false');
      });
    });
    document.addEventListener('click', function(){
      langMenu.classList.remove('open');
      langBtn.setAttribute('aria-expanded','false');
    });
  }

  // Customers marquee (home only)
  var customers = [
    { n: 'Bricorama', src: 'https://dspinvest.lu/wp-content/uploads/2024/06/bricorama.png' },
    { n: 'Vertugo', src: 'https://dspinvest.lu/wp-content/uploads/2024/06/Logotype-vertugo-705x233-copy.png' },
    { n: 'OBI', src: 'https://dspinvest.lu/wp-content/uploads/2024/06/OBI.png' },
    { n: 'Hornbach', src: 'https://dspinvest.lu/wp-content/uploads/2024/06/hornbach.png' },
    { n: 'Les Mousquetaires', src: 'https://dspinvest.lu/wp-content/uploads/2024/06/Les_Mousquetaires_logo_2009.svg_.png' },
    { n: 'Racetools', src: 'https://dspinvest.lu/wp-content/uploads/2024/06/Racetools.jpeg' },
    { n: 'M&M', src: 'https://dspinvest.lu/wp-content/uploads/2024/06/mm-logo__1_.png' },
    { n: 'Hubo', src: 'https://dspinvest.lu/wp-content/uploads/2024/06/hubo-logo.png' },
    { n: 'Curaprox', src: 'https://dspinvest.lu/wp-content/uploads/2024/06/curaprox.png' },
    { n: 'Hagebau', src: 'https://dspinvest.lu/wp-content/uploads/2024/06/hagebau.png' },
    { n: 'Brico Cash', src: 'https://dspinvest.lu/wp-content/uploads/2024/06/brico-cash.png' },
    { n: 'Bricomarche', src: 'https://dspinvest.lu/wp-content/uploads/2024/06/brico_marche-v3.png' }
  ];
  var marquee = document.getElementById('dspMarquee');
  if (marquee) {
    marquee.innerHTML = customers.concat(customers).map(function(c){
      return '<div class="dsp-cust-tile"><img src="' + c.src + '" alt="' + c.n + ' logo" loading="lazy"></div>';
    }).join('');
  }

  // Reveal on scroll + count up
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(ents){
      ents.forEach(function(e){
        if (!e.isIntersecting) return;
        var el = e.target;
        var d = parseFloat(el.getAttribute('data-delay') || '0');
        el.style.transitionDelay = d + 'ms';
        el.classList.add('in');
        var counts = el.querySelectorAll ? el.querySelectorAll('[data-count]') : [];
        counts.forEach(countUp);
        io.unobserve(el);
      });
    }, { threshold: 0.16 });
    document.querySelectorAll('[data-reveal]').forEach(function(el){ io.observe(el); });
  } else {
    document.querySelectorAll('[data-reveal]').forEach(function(el){ el.classList.add('in'); });
  }
  function countUp(el){
    if (el.__c) return; el.__c = true;
    var target = parseFloat(el.getAttribute('data-count'));
    if (isNaN(target)) return;
    var suffix = el.getAttribute('data-suffix') || '';
    var dur = 1300, start = performance.now();
    function step(t){
      var p = Math.min(1, (t - start) / dur);
      var ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * ease) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // Image fallback
  document.querySelectorAll('img').forEach(function(img){
    img.addEventListener('error', function(){
      if (img.dataset.fb) return;
      img.dataset.fb = '1';
      img.style.opacity = '0.4';
    });
  });
})();
