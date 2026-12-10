/* ============================================================
   NAVBAR — scroll state + mobile toggle
============================================================ */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveLink();
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = navToggle.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = navToggle.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

/* ============================================================
   ACTIVE LINK HIGHLIGHT
============================================================ */
function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 100;

  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < top + height) {
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

/* ============================================================
   REVEAL ON SCROLL
============================================================ */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger siblings in same parent
        const siblings = entry.target.parentElement.querySelectorAll('.reveal');
        siblings.forEach((el, idx) => {
          if (el === entry.target) {
            setTimeout(() => {
              el.classList.add('visible');
            }, 0);
          }
        });
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach((el, i) => {
  revealObserver.observe(el);
});

/* ============================================================
   STAGGER REVEAL for grid children
============================================================ */
const staggerObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const children = entry.target.querySelectorAll('.reveal');
        children.forEach((child, i) => {
          setTimeout(() => child.classList.add('visible'), i * 100);
        });
        staggerObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.05 }
);

document.querySelectorAll('.projects-grid, .skills-grid, .achievements-grid, .timeline').forEach(grid => {
  staggerObserver.observe(grid);
});

/* ============================================================
   CONTACT FORM
============================================================ */
const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formNote.style.color = '#ff6b6b';
    formNote.textContent = 'Please fill in all required fields.';
    return;
  }

  // Build mailto link
  const subject = document.getElementById('subject').value.trim() || 'Portfolio Enquiry';
  const body = `Hi Manish,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`;
  const mailtoUrl = `mailto:manish70422@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoUrl;

  formNote.style.color = '#00d4aa';
  formNote.textContent = '✓ Opening your email client...';
  form.reset();
  setTimeout(() => { formNote.textContent = ''; }, 4000);
});

/* ============================================================
   SMOOTH SCROLL for all anchor links
============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 72;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ============================================================
   CURSOR GLOW (subtle)
============================================================ */
const glow = document.createElement('div');
glow.style.cssText = `
  position: fixed;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(108,99,255,0.06) 0%, transparent 70%);
  pointer-events: none;
  transform: translate(-50%, -50%);
  z-index: 0;
  transition: opacity 0.3s;
  top: 0; left: 0;
`;
document.body.appendChild(glow);

let mouseX = 0, mouseY = 0;
let glowX = 0, glowY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateGlow() {
  glowX += (mouseX - glowX) * 0.08;
  glowY += (mouseY - glowY) * 0.08;
  glow.style.left = glowX + 'px';
  glow.style.top = glowY + 'px';
  requestAnimationFrame(animateGlow);
}
animateGlow();

/* ============================================================
   TYPED TEXT in hero (subtle)
============================================================ */
const tagEl = document.querySelector('.hero-tag');
if (tagEl) {
  const texts = ['Product Manager · 5+ Years', 'Fintech Specialist', 'Data-Driven PM', 'Builder at Heart'];
  let idx = 0;
  let charIdx = 0;
  let deleting = false;
  let waiting = false;

  function typeLoop() {
    const current = texts[idx];
    if (waiting) {
      setTimeout(typeLoop, 1800);
      waiting = false;
      return;
    }
    if (!deleting && charIdx <= current.length) {
      tagEl.textContent = current.slice(0, charIdx);
      charIdx++;
      if (charIdx > current.length) {
        waiting = true;
        deleting = true;
      }
      setTimeout(typeLoop, 80);
    } else if (deleting && charIdx >= 0) {
      tagEl.textContent = current.slice(0, charIdx);
      charIdx--;
      if (charIdx < 0) {
        deleting = false;
        idx = (idx + 1) % texts.length;
        charIdx = 0;
        setTimeout(typeLoop, 300);
        return;
      }
      setTimeout(typeLoop, 40);
    }
  }

  // Start after initial animation
  setTimeout(typeLoop, 2000);
}

/* ============================================================
   INIT
============================================================ */
updateActiveLink();
