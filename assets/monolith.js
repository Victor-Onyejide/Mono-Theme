document.addEventListener('DOMContentLoaded', () => {
  initRevealAnimations();
  initMobileNavigation();
  initParallaxScroll();
  initLegacyLandingFeatures();
  initCartDrawer();
  initProductGallery();
  initProductVariants();
  initStickyAddToCart();
  initRecommendations();
  initRecentlyViewed();
});

function initRevealAnimations() {
  const reveals = document.querySelectorAll('.monolith-reveal');
  if (!reveals.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    }, { threshold: 0.18 });

    reveals.forEach((item) => observer.observe(item));
    return;
  }

  reveals.forEach((item) => item.classList.add('is-visible'));
}

function initMobileNavigation() {
  const toggles = document.querySelectorAll('[data-menu-toggle]');
  toggles.forEach((toggle) => {
    const navId = toggle.getAttribute('aria-controls');
    const mobileNav = navId ? document.getElementById(navId) : document.querySelector('[data-mobile-nav]');
    if (!mobileNav) return;

    toggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  });
}

function initParallaxScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const items = Array.from(document.querySelectorAll([
    '.monolith-hero__copy',
    '.monolith-hero__visual',
    '.monolith-artist-card',
    '.monolith-collection-card',
    '.monolith-product-card',
    '.monolith-panel',
    '.monolith-review-card',
    '.monolith-form-card',
    '.monolith-journal-item',
    '.monolith-search-card'
  ].join(',')));

  if (!items.length) return;

  const speeds = new Map();
  items.forEach((item, index) => {
    const speed = item.classList.contains('monolith-hero__copy')
      ? -24
      : item.classList.contains('monolith-hero__visual')
        ? 30
        : (index % 2 === 0 ? 16 : -16);

    speeds.set(item, speed);
  });

  let ticking = false;

  const updateParallax = () => {
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

    items.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const isVisible = rect.bottom > 0 && rect.top < viewportHeight;
      if (!isVisible) return;

      const speed = speeds.get(item) || 0;
      const progress = ((rect.top + rect.height / 2) - viewportHeight / 2) / viewportHeight;
      const offset = Math.max(-1, Math.min(1, progress)) * speed;
      item.style.setProperty('--monolith-parallax-y', `${offset.toFixed(2)}px`);
    });

    ticking = false;
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateParallax);
  };

  updateParallax();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}

function initLegacyLandingFeatures() {
  const root = document.querySelector('[data-monolith-root]');
  if (!root) return;

  const timeEl = root.querySelector('[data-time]');
  const soundToggle = root.querySelector('[data-sound-toggle]');
  const monolithWrap = root.querySelector('[data-monolith-3d]');
  const monolith = monolithWrap?.querySelector('.monolith-3d');
  const glow = monolithWrap?.querySelector('.monolith-glow');

  const updateTime = () => {
    if (!timeEl) return;
    const formatter = new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit' });
    timeEl.textContent = formatter.format(new Date());
  };

  updateTime();
  window.setInterval(updateTime, 1000);

  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      root.classList.toggle('is-sound-on');
    });
  }

  const animateMonolith = () => {
    if (!monolithWrap || !monolith || !glow) return;

    const rect = monolithWrap.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const progress = (viewportHeight - rect.top) / (viewportHeight + rect.height);
    const clamped = Math.max(0, Math.min(1, progress));

    const rotateY = -18 + clamped * 36;
    const rotateX = 8 - clamped * 16;
    const y = 80 - clamped * 160;
    const scale = clamped < 0.5
      ? 0.92 + (clamped / 0.5) * 0.13
      : 1.05 - ((clamped - 0.5) / 0.5) * 0.09;

    monolith.style.transform = `translate3d(-50%, calc(-50% + ${y}px), 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;
    glow.style.transform = `translate(-50%, calc(-50% + ${-clamped * 120}px))`;
  };

  animateMonolith();
  window.addEventListener('scroll', animateMonolith, { passive: true });
  window.addEventListener('resize', animateMonolith);
}

function initCartDrawer() {
  const drawer = document.querySelector('[data-cart-drawer]');
  const overlay = document.querySelector('[data-cart-overlay]');
  if (!drawer || !overlay) return;

  const openDrawer = () => {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.hidden = false;
  };

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.hidden = true;
  };

  document.querySelectorAll('[data-cart-trigger]').forEach((trigger) => {
    trigger.addEventListener('click', openDrawer);
  });

  document.querySelectorAll('[data-cart-close]').forEach((trigger) => {
    trigger.addEventListener('click', closeDrawer);
  });

  overlay.addEventListener('click', closeDrawer);
}

function initProductGallery() {
  document.querySelectorAll('[data-product-gallery]').forEach((gallery) => {
    const main = gallery.querySelector('[data-gallery-main]');
    if (!main) return;

    gallery.querySelectorAll('[data-media-id]').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const mediaId = thumb.getAttribute('data-media-id');
        const template = mediaId ? gallery.querySelector(`[data-media-template="${mediaId}"]`) : null;
        if (!template) return;

        main.innerHTML = template.innerHTML;

        gallery.querySelectorAll('[data-media-id]').forEach((btn) => {
          btn.classList.remove('is-active');
        });
        thumb.classList.add('is-active');
      });
    });
  });
}

function initProductVariants() {
  const variantsNode = document.querySelector('[data-product-variants]');
  const form = document.querySelector('[data-product-form]');
  if (!variantsNode || !form) return;

  let variants = [];
  try {
    variants = JSON.parse(variantsNode.textContent || '[]');
  } catch {
    variants = [];
  }

  if (!variants.length) return;

  const optionSelectors = Array.from(form.querySelectorAll('[data-variant-option]'));
  const idInput = form.querySelector('[data-variant-id]');
  const addButton = form.querySelector('button[type="submit"]');

  const updateVariant = () => {
    const selected = optionSelectors.map((select) => select.value);
    const matched = variants.find((variant) => {
      return variant.options.every((value, index) => value === selected[index]);
    });

    if (!matched || !idInput) return;

    idInput.value = matched.id;
    if (addButton) addButton.disabled = !matched.available;

    const priceContainer = document.querySelector('.monolith-product-info .monolith-price__current');
    if (priceContainer && matched.price) {
      const price = new Intl.NumberFormat(undefined, { style: 'currency', currency: window.Shopify?.currency?.active || 'USD' })
        .format(matched.price / 100);
      priceContainer.textContent = price;
    }
  };

  optionSelectors.forEach((select) => select.addEventListener('change', updateVariant));
  updateVariant();
}

function initStickyAddToCart() {
  const sticky = document.querySelector('[data-sticky-atc]');
  const form = document.querySelector('[data-product-form]');
  const button = document.querySelector('[data-sticky-atc-submit]');
  if (!sticky || !form || !button) return;

  const toggleSticky = () => {
    const rect = form.getBoundingClientRect();
    const shouldShow = rect.bottom < 0;
    sticky.classList.toggle('is-visible', shouldShow);
  };

  window.addEventListener('scroll', toggleSticky, { passive: true });
  window.addEventListener('resize', toggleSticky);
  toggleSticky();

  button.addEventListener('click', () => {
    form.requestSubmit();
  });
}

function initRecommendations() {
  document.querySelectorAll('[data-recommendations-root]').forEach(async (container) => {
    const hasProducts = container.querySelector('.monolith-product-card');
    if (hasProducts) return;

    const url = container.getAttribute('data-url');
    if (!url) return;

    try {
      const response = await fetch(url);
      if (!response.ok) return;

      const text = await response.text();
      const documentFragment = new DOMParser().parseFromString(text, 'text/html');
      const incoming = documentFragment.querySelector('[data-recommendations-root]');
      if (incoming) container.innerHTML = incoming.innerHTML;
    } catch {
      // Keep silent and let section remain empty if recommendations fail.
    }
  });
}

function initRecentlyViewed() {
  const productSection = document.querySelector('[data-product-section]');
  if (!productSection) return;

  const handle = productSection.getAttribute('data-product-handle');
  if (!handle) return;

  const storageKey = 'monolith:recently_viewed';
  let next = [handle];

  try {
    const current = JSON.parse(localStorage.getItem(storageKey) || '[]');
    next = [handle, ...current.filter((item) => item !== handle)].slice(0, 6);
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    return;
  }

  const target = productSection.querySelector('[data-recently-viewed]');
  if (!target) return;

  const others = next.filter((item) => item !== handle).slice(0, 4);
  if (!others.length) return;

  const header = document.createElement('h3');
  header.textContent = 'Recently viewed';
  header.style.marginTop = '28px';
  target.appendChild(header);

  const list = document.createElement('div');
  list.className = 'monolith-trust-badges';

  others.forEach((item) => {
    const link = document.createElement('a');
    link.className = 'monolith-trust-badges__item';
    link.href = `/products/${item}`;
    link.textContent = item.replace(/-/g, ' ');
    list.appendChild(link);
  });

  target.appendChild(list);
}
