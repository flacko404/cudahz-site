const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.getElementById('site-nav');

if (navToggle && siteNav) {
  const closeNav = () => {
    siteNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
      closeNav();
      navToggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!siteNav.classList.contains('is-open')) return;
    if (!siteNav.contains(event.target) && !navToggle.contains(event.target)) {
      closeNav();
    }
  });
}

document.querySelectorAll('.tee-card').forEach((card) => {
  const product = card.dataset.product;
  const orderBtn = card.querySelector('.order-btn');
  const sizeButtons = card.querySelectorAll('.size-btn');

  const updateOrderLink = (size) => {
    const message = `Hi Cudahz, I'd like to order the ${product} in size ${size} for 800 KES.`;
    orderBtn.href = `https://wa.me/254708043011?text=${encodeURIComponent(message)}`;
    orderBtn.setAttribute('aria-label', `Order the ${product} in size ${size} on WhatsApp`);
  };

  const initial = card.querySelector('.size-btn.is-selected');
  if (initial) updateOrderLink(initial.dataset.size);

  sizeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      sizeButtons.forEach((other) => {
        const selected = other === button;
        other.classList.toggle('is-selected', selected);
        other.setAttribute('aria-pressed', String(selected));
      });
      updateOrderLink(button.dataset.size);
      orderBtn.classList.remove('is-bumped');
      void orderBtn.offsetWidth;
      orderBtn.classList.add('is-bumped');
    });
  });
});
