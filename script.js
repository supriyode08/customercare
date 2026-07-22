(function(){
    "use strict";

    // ---- Navbar scroll state ----
    var navbar = document.getElementById('navbar');
    function onScroll(){
      if (window.scrollY > 12) { navbar.classList.add('scrolled'); }
      else { navbar.classList.remove('scrolled'); }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ---- Mobile menu ----
    var hamburger = document.getElementById('hamburger');
    var mobilePanel = document.getElementById('mobile-panel');

    function closeMenu(){
      hamburger.classList.remove('open');
      mobilePanel.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
    function toggleMenu(){
      var isOpen = mobilePanel.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }
    hamburger.addEventListener('click', toggleMenu);
    mobilePanel.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', closeMenu);
    });
    window.addEventListener('keydown', function(e){
      if (e.key === 'Escape') closeMenu();
    });

    // ---- Scroll reveal ----
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      reveals.forEach(function(el){ io.observe(el); });
    } else {
      reveals.forEach(function(el){ el.classList.add('in-view'); });
    }

    // ---- Typewriter role rotator ----
    var words = ['Complaint Resolution', 'CCC Operations', 'Consumer Court Cases', 'TAT Management'];
    var el = document.getElementById('typewriter');
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (el && !reduceMotion) {
      var wIndex = 0, cIndex = 0, deleting = false;

      function tick(){
        var current = words[wIndex];
        if (!deleting) {
          cIndex++;
          el.textContent = current.slice(0, cIndex);
          if (cIndex === current.length) {
            deleting = true;
            setTimeout(tick, 1400);
            return;
          }
        } else {
          cIndex--;
          el.textContent = current.slice(0, cIndex);
          if (cIndex === 0) {
            deleting = false;
            wIndex = (wIndex + 1) % words.length;
          }
        }
        setTimeout(tick, deleting ? 45 : 90);
      }
      setTimeout(tick, 1200);
    }

    // ---- Footer year ----
    document.getElementById('year').textContent = new Date().getFullYear();
  })();
