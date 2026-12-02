/**
 * Portfolio Interactive Controller (ES6+)
 * - Accessible mobile hamburger menu
 * - Project detail modal popups with focus trap
 * - Active section scrollspy & contact form validation
 */

const PROJECT_CATALOG = new Map([
  [
    'pulseboard',
    {
      title: 'PulseBoard Telemetry UI',
      category: 'Web Application · 2026',
      summary:
        'A responsive real-time analytics interface built to help engineering teams inspect service health, latency percentiles, and incident logs across mobile and desktop viewports.',
      challenge:
        'Dense telemetry tables and multi-panel charts frequently break on narrow viewports or create heavy layout shifts during filter updates.',
      solution:
        'Engineered a CSS Grid dashboard shell with fluid breakpoint collapses, keyboard-navigable filter tabs, and lightweight ES6+ DOM state updates.',
      tags: ['Semantic HTML5', 'TailwindCSS', 'CSS Grid', 'JavaScript ES6+'],
      highlights: [
        'Zero horizontal overflow across 320px–1440px+ viewports',
        'Full keyboard support with ARIA tablist/tabpanel semantics',
        'Sub-50ms client-side filtering without external framework overhead'
      ],
      liveUrl: 'https://github.com/taha-siddique',
      repoUrl: 'https://github.com/taha-siddique'
    }
  ],
  [
    'forma-kit',
    {
      title: 'Forma Design Tokens & Kit',
      category: 'UI Component Library · 2026',
      summary:
        'A lightweight design system starter featuring accessible buttons, cards, forms, and modal dialogs driven by CSS custom properties.',
      challenge:
        'Teams needed consistent spacing, contrast-safe color tokens, and reusable modal behavior without bundling a massive runtime library.',
      solution:
        'Defined a semantic token architecture in CSS3 paired with small, composable ES6+ behavior controllers for focus trapping and disclosure states.',
      tags: ['CSS3 Variables', 'WAI-ARIA', 'Media Queries', 'ES6 Modules'],
      highlights: [
        'WCAG AA-compliant contrast ratios across surface elevations',
        'Automatic reduced-motion support via prefers-reduced-motion',
        'Drop-in modal & drawer primitives under 4 KB gzipped'
      ],
      liveUrl: 'https://github.com/taha-siddique',
      repoUrl: 'https://github.com/taha-siddique'
    }
  ],
  [
    'snaproute',
    {
      title: 'SnapRoute Markdown Studio',
      category: 'Productivity Tool · 2025',
      summary:
        'A split-screen Markdown authoring workspace in the browser with instant document preview, persistent drafts, and collapsible mobile drawers.',
      challenge:
        'Keeping editing and live preview effortless on smartphones where side-by-side panes are too cramped.',
      solution:
        'Implemented responsive media queries that transition from split Flexbox panes on desktop to a clean mode switcher and slide-out drawer on mobile.',
      tags: ['HTML5', 'Flexbox', 'JavaScript ES6+', 'LocalStorage API'],
      highlights: [
        'Instant autosave with LocalStorage recovery across page reloads',
        'Responsive pane toggle tailored for touch devices',
        'Clean semantic document export ready for static publishing'
      ],
      liveUrl: 'https://github.com/taha-siddique',
      repoUrl: 'https://github.com/taha-siddique'
    }
  ],
  [
    'cloudlaunch',
    {
      title: 'CloudLaunch Edge Platform',
      category: 'Marketing Site · 2025',
      summary:
        'A responsive developer product landing page built around clean semantic landmarks, fluid clamp() typography, and edge deployment workflows.',
      challenge:
        'Delivering rich visual hierarchy and interactive feature comparisons while keeping First Contentful Paint near-instant.',
      solution:
        'Paired pure CSS visual previews with deferred ES6+ scripts and edge caching headers configured for Vercel and GitHub Pages.',
      tags: ['Semantic HTML5', 'CSS3 Clamp', 'Vercel', 'GitHub Pages'],
      highlights: [
        'Pure CSS artwork eliminating heavy hero raster assets',
        'Automated CI/CD deployment pipeline on push to main',
        'Accessible skip links, landmarks, and keyboard focus styling'
      ],
      liveUrl: 'https://github.com/taha-siddique',
      repoUrl: 'https://github.com/taha-siddique'
    }
  ]
]);

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const initMobileMenu = () => {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburgerBtn || !mobileMenu) return;

  const mobileLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
  const desktopQuery = window.matchMedia('(min-width: 769px)');

  const setMenuOpen = (isOpen) => {
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    hamburgerBtn.classList.toggle('is-open', isOpen);
    mobileMenu.hidden = !isOpen;
    document.body.classList.toggle('menu-open', isOpen);
  };

  hamburgerBtn.addEventListener('click', () => {
    const currentlyOpen = hamburgerBtn.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!currentlyOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && hamburgerBtn.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      hamburgerBtn.focus();
    }
  });

  const handleViewportChange = (event) => {
    if (event.matches) setMenuOpen(false);
  };

  if (typeof desktopQuery.addEventListener === 'function') {
    desktopQuery.addEventListener('change', handleViewportChange);
  }
};

const initProjectModal = () => {
  const modalBackdrop = document.getElementById('project-modal');
  const modalDialog = modalBackdrop?.querySelector('.modal-dialog');
  const closeBtn = document.getElementById('modal-close-btn');
  const triggerButtons = document.querySelectorAll('.open-modal-btn');

  if (!modalBackdrop || !modalDialog || !closeBtn || triggerButtons.length === 0) return;

  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalChallenge = document.getElementById('modal-challenge');
  const modalSolution = document.getElementById('modal-solution');
  const modalTags = document.getElementById('modal-tags');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalLiveLink = document.getElementById('modal-live-link');
  const modalRepoLink = document.getElementById('modal-repo-link');

  let lastTriggerEl = null;

  const renderListItems = (container, items) => {
    container.replaceChildren(
      ...items.map((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        return li;
      })
    );
  };

  const openModal = (projectId, triggerEl) => {
    const project = PROJECT_CATALOG.get(projectId);
    if (!project) return;

    lastTriggerEl = triggerEl;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;
    modalChallenge.textContent = project.challenge;
    modalSolution.textContent = project.solution;
    renderListItems(modalTags, project.tags);
    renderListItems(modalHighlights, project.highlights);

    modalLiveLink.href = project.liveUrl;
    modalRepoLink.href = project.repoUrl;

    modalBackdrop.hidden = false;
    document.body.classList.add('modal-open');
    closeBtn.focus();
  };

  const closeModal = () => {
    if (modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl instanceof HTMLElement) {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  };

  triggerButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const { project } = button.dataset;
      if (project) openModal(project, button);
    });
  });

  closeBtn.addEventListener('click', closeModal);

  modalBackdrop.addEventListener('click', (event) => {
    if (event.target === modalBackdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (modalBackdrop.hidden) return;

    if (event.key === 'Escape') {
      closeModal();
      return;
    }

    if (event.key === 'Tab') {
      const focusable = Array.from(modalDialog.querySelectorAll(FOCUSABLE_SELECTOR));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
};

const initScrollSpy = () => {
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const sections = navLinks
    .map((link) => {
      const targetId = link.getAttribute('href')?.slice(1);
      return targetId ? document.getElementById(targetId) : null;
    })
    .filter(Boolean);

  if (sections.length === 0 || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === activeId);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
};

const initContactForm = () => {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  if (!form || !statusEl) return;

  const fields = [
    { input: document.getElementById('contact-name'), error: document.getElementById('error-name'), label: 'name' },
    { input: document.getElementById('contact-email'), error: document.getElementById('error-email'), label: 'email' },
    { input: document.getElementById('contact-subject'), error: document.getElementById('error-subject'), label: 'subject' },
    { input: document.getElementById('contact-message'), error: document.getElementById('error-message'), label: 'message' }
  ];

  const validateField = ({ input, error, label }) => {
    if (!input || !error) return true;
    const value = input.value.trim();
    let message = '';

    if (!value) {
      message = `Please enter your ${label}.`;
    } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      message = 'Please enter a valid email address.';
    }

    input.classList.toggle('has-error', Boolean(message));
    error.textContent = message;
    return !message;
  };

  fields.forEach((field) => {
    field.input?.addEventListener('input', () => {
      if (field.input.classList.contains('has-error')) {
        validateField(field);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    statusEl.textContent = '';

    const allValid = fields.every(validateField);
    if (!allValid) {
      const firstInvalid = fields.find((f) => f.input?.classList.contains('has-error'));
      firstInvalid?.input?.focus();
      return;
    }

    const senderName = fields[0].input.value.trim();
    statusEl.textContent = `Thanks, ${senderName}! Your message has been validated and prepared.`;
    form.reset();
  });
};

const initFooterYear = () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initProjectModal();
  initScrollSpy();
  initContactForm();
  initFooterYear();
});
