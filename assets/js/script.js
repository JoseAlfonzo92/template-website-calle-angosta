document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const faqContainer = document.querySelector('.faq-content'); 

  if (toggle && mobileNav) {
    const closeNav = () => {
      mobileNav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    const openNav = () => {
      mobileNav.classList.add('open');
      toggle.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
    };

    // Toggle button click + keyboard Enter/Space
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      mobileNav.classList.toggle('open');
      toggle.classList.toggle('open');
      const expanded = mobileNav.classList.contains('open');
      toggle.setAttribute('aria-expanded', String(expanded));
    });

    toggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle.click();
      }
    });

    // Close when clicking a link delegation or outside
    mobileNav.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (link) closeNav();
    });

    document.addEventListener('click', (e) => {
      if (
        mobileNav.classList.contains('open') &&
        !mobileNav.contains(e.target) &&
        !toggle.contains(e.target)
      ) {
        closeNav();
      }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        closeNav();
      }
    });
  }

  // FAQ accordion using delegation for better performance
  if (faqContainer) {
    faqContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-question');
      if (!btn) return;
      const item = btn.parentElement;
      const isActive = item.classList.toggle('active');

      // update aria-expanded for accessibility
      btn.setAttribute('aria-expanded', String(isActive));

      // animate max-height reliably optional: compute scrollHeight
      const answer = item.querySelector('.faq-answer');
      if (answer) {
        if (isActive) {
          answer.style.maxHeight = answer.scrollHeight + 'px';
        } else {
          answer.style.maxHeight = null;
        }
      }
    });

    // Keyboard support for FAQ Enter/Space
    faqContainer.addEventListener('keydown', (e) => {
      const btn = e.target.closest('.faq-question');
      if (!btn) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });

    // Initialize aria-expanded and max-height for any pre-open items
    faqContainer.querySelectorAll('.faq-item').forEach(item => {
      const btn = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      const active = item.classList.contains('active');
      if (btn) btn.setAttribute('aria-expanded', String(active));
      if (answer && active) answer.style.maxHeight = answer.scrollHeight + 'px';
    });
  }
});
