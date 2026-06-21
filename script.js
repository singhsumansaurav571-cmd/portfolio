/* ==========================================================================
   SUMAN SAURAV — DEVELOPER PORTFOLIO
   script.js — handles loading, navbar, typing effect, counters,
   scroll reveals, custom cursor, form validation, and more.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------ */
  /* 1. LOADING SCREEN                                       */
  /* ------------------------------------------------------ */
  const loader = document.getElementById('loader');

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 900);
  });

  // Fallback in case 'load' already fired or takes too long
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 3000);


  /* ------------------------------------------------------ */
  /* 2. SET CURRENT YEAR IN FOOTER                           */
  /* ------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  /* ------------------------------------------------------ */
  /* 3. NAVBAR: BLUR ON SCROLL + SCROLL PROGRESS BAR         */
  /* ------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  function handleScrollEffects() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    // Navbar blur state
    if (scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll progress bar
    scrollProgress.style.width = `${progress}%`;

    // Back to top button visibility
    if (scrollY > 500) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  }

  window.addEventListener('scroll', handleScrollEffects, { passive: true });
  handleScrollEffects(); // run once on load


  /* ------------------------------------------------------ */
  /* 4. BACK TO TOP BUTTON                                   */
  /* ------------------------------------------------------ */
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* ------------------------------------------------------ */
  /* 5. MOBILE HAMBURGER MENU                                 */
  /* ------------------------------------------------------ */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMobileMenu() {
    const isActive = hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isActive);
    document.body.style.overflow = isActive ? 'hidden' : '';
  }

  hamburger.addEventListener('click', toggleMobileMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });


  /* ------------------------------------------------------ */
  /* 6. ACTIVE NAVBAR SECTION HIGHLIGHTING                    */
  /* ------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  function setActiveLink(sectionId) {
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === sectionId);
    });
  }

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

  sections.forEach(section => sectionObserver.observe(section));


  /* ------------------------------------------------------ */
  /* 7. TYPING EFFECT — ANIMATED ROLES                        */
  /* ------------------------------------------------------ */
  const typingTextEl = document.getElementById('typingText');
  const roles = ['Web Developer', 'Frontend Developer', 'DSA Enthusiast', 'Problem Solver'];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      // Typing forward
      typingTextEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1600); // pause at full word
        return;
      }
      setTimeout(typeLoop, 85);
    } else {
      // Deleting
      typingTextEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeLoop, 400);
        return;
      }
      setTimeout(typeLoop, 40);
    }
  }

  if (typingTextEl) typeLoop();


  /* ------------------------------------------------------ */
  /* 8. SCROLL REVEAL ANIMATIONS (fade-up)                    */
  /* ------------------------------------------------------ */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const timelineItems = document.querySelectorAll('.timeline-item');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

  // Stagger child reveal slightly for grids (skills/projects)
  document.querySelectorAll('.skills-grid, .projects-grid').forEach(grid => {
    Array.from(grid.children).forEach((child, i) => {
      child.style.transitionDelay = `${i * 0.08}s`;
    });
  });

  // Timeline dot pulse animation trigger
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.4 });

  timelineItems.forEach(item => timelineObserver.observe(item));


  /* ------------------------------------------------------ */
  /* 9. ANIMATED COUNTERS (About section stats)               */
  /* ------------------------------------------------------ */
  const counters = document.querySelectorAll('.stat-number');

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1600; // ms
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic for a satisfying deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);

      el.textContent = value + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target + suffix;
      }
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));


  /* ------------------------------------------------------ */
  /* 10. SKILL PROGRESS BARS ANIMATION                        */
  /* ------------------------------------------------------ */
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const skillBarObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.dataset.width;
        // Small delay so the reveal animation settles first
        setTimeout(() => {
          bar.style.width = `${width}%`;
        }, 150);
        skillBarObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.4 });

  skillBars.forEach(bar => skillBarObserver.observe(bar));


  /* ------------------------------------------------------ */
  /* 11. CUSTOM CURSOR GLOW                                   */
  /* ------------------------------------------------------ */
  const cursorGlow = document.getElementById('cursorGlow');
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  if (cursorGlow && !isTouchDevice) {
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorGlow.classList.add('active');
    });

    window.addEventListener('mouseleave', () => {
      cursorGlow.classList.remove('active');
    });

    // Smooth lerp animation loop for the glow following the cursor
    function animateCursorGlow() {
      glowX += (mouseX - glowX) * 0.12;
      glowY += (mouseY - glowY) * 0.12;
      cursorGlow.style.transform = `translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursorGlow);
    }
    animateCursorGlow();
  }


  /* ------------------------------------------------------ */
  /* 12. SMOOTH SCROLLING FOR ANCHOR LINKS                    */
  /* ------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });


  /* ------------------------------------------------------ */
  /* 13b. PROJECT FILTER PILLS                                */
  /* ------------------------------------------------------ */
  const filterPills = document.querySelectorAll('.filter-pill');
  const projectCards = document.querySelectorAll('.project-card');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;

      // Update active pill state
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      // Show/hide project cards based on category match
      projectCards.forEach(card => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('filtered-out', !matches);
      });
    });
  });


  /* ------------------------------------------------------ */
  /* 14. CONTACT FORM VALIDATION + EMAILJS SUBMIT              */
  /* ------------------------------------------------------ */

  // ===== EmailJS configuration =====
  // 1. Create a free account at https://www.emailjs.com
  // 2. Add an Email Service (e.g. connect your Gmail) -> copy its "Service ID"
  // 3. Create an Email Template with variables {{name}} {{email}} {{subject}} {{message}}
  //    -> copy its "Template ID"
  // 4. Go to Account > General -> copy your "Public Key"
  // 5. Paste all three values below.
  const EMAILJS_PUBLIC_KEY = 'D50cAzt-bg7BlZGo9';
  const EMAILJS_SERVICE_ID = 'service_mxdn0gz';
  const EMAILJS_TEMPLATE_ID = 'template_11pd1mq';

  // Initialize EmailJS once the SDK has loaded (loaded via <script> in index.html)
  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const formFailure = document.getElementById('formFailure');

  function showError(inputEl, errorEl, message) {
    inputEl.classList.add('invalid');
    errorEl.textContent = message;
  }

  function clearError(inputEl, errorEl) {
    inputEl.classList.remove('invalid');
    errorEl.textContent = '';
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Name validation
      if (nameInput.value.trim().length < 2) {
        showError(nameInput, nameError, 'Please enter your name.');
        isValid = false;
      } else {
        clearError(nameInput, nameError);
      }

      // Email validation
      if (!isValidEmail(emailInput.value.trim())) {
        showError(emailInput, emailError, 'Please enter a valid email address.');
        isValid = false;
      } else {
        clearError(emailInput, emailError);
      }

      // Subject validation
      if (subjectInput.value.trim().length < 3) {
        showError(subjectInput, subjectError, 'Please enter a subject.');
        isValid = false;
      } else {
        clearError(subjectInput, subjectError);
      }

      // Message validation
      if (messageInput.value.trim().length < 10) {
        showError(messageInput, messageError, 'Message should be at least 10 characters.');
        isValid = false;
      } else {
        clearError(messageInput, messageError);
      }

      if (!isValid) return;

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const submitText = document.getElementById('submitText');
      const originalText = submitText.textContent;

      submitText.textContent = 'Sending...';
      submitBtn.disabled = true;
      formFailure.classList.remove('show');

      // Guard: remind to configure EmailJS before it can actually send
      if (
        typeof emailjs === 'undefined' ||
        EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY' ||
        EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' ||
        EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID'
      ) {
        console.warn('EmailJS is not configured yet. Add your Public Key, Service ID, and Template ID in script.js.');
        submitText.textContent = originalText;
        submitBtn.disabled = false;
        formFailure.classList.add('show');
        return;
      }

      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        subject: subjectInput.value.trim(),
        message: messageInput.value.trim(),
      })
        .then(() => {
          formSuccess.classList.add('show');
          contactForm.reset();
          setTimeout(() => formSuccess.classList.remove('show'), 5000);
        })
        .catch((error) => {
          console.error('EmailJS send failed:', error);
          formFailure.classList.add('show');
          setTimeout(() => formFailure.classList.remove('show'), 5000);
        })
        .finally(() => {
          submitText.textContent = originalText;
          submitBtn.disabled = false;
        });
    });

    // Clear individual error on input
    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
      input.addEventListener('input', () => {
        input.classList.remove('invalid');
      });
    });
  }

});
