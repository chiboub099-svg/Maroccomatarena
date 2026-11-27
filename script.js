/* ========================================
   COMBAT ARENA MAROC - INTERACTIVE FUNCTIONALITY
   Mobile Nav, Language Toggle, Carousel, Particles, Animations
   ======================================== */

(function() {
  'use strict';

  /* ========================================
     STATE & CONFIGURATION
     ======================================== */
  const state = {
    lang: 'ar',
    cartCount: 0,
    isMobileNavOpen: false,
    isDropdownOpen: false,
    carouselPosition: 0,
    touchStartX: 0,
    particles: []
  };

  const config = {
    particlesCount: 30,
    statsDuration: 2000,
    toastDuration: 4000,
    carouselAutoPlayDelay: 5000
  };

  /* ========================================
     PRODUCT DATA
     ======================================== */
  const categoriesData = [
    {
      id: 'mma',
      name: 'MMA / GRAPPLING',
      nameFr: 'MMA / GRAPPLING',
      count: '120+ Produits',
      countFr: '120+ Produits',
      image: 'https://placeholder.com/600x450/e83e3e/ffffff?text=Category+MMA',
      href: 'products.html?cat=mma'
    },
    {
      id: 'boxing',
      name: 'BOXE ANGLAISE',
      nameFr: 'BOXE ANGLAISE',
      count: '85+ Produits',
      countFr: '85+ Produits',
      image: 'https://placeholder.com/600x450/1a1a1f/ffffff?text=Category+Boxing',
      href: 'products.html?cat=boxing'
    },
    {
      id: 'muaythai',
      name: 'MUAY THAI',
      nameFr: 'MUAY THAI',
      count: '95+ Produits',
      countFr: '95+ Produits',
      image: 'https://placeholder.com/600x450/009cde/ffffff?text=Category+Muay+Thai',
      href: 'products.html?cat=muaythai'
    },
    {
      id: 'jiujitsu',
      name: 'JIU-JITSU BRÉSILIEN',
      nameFr: 'JIU-JITSU BRÉSILIEN',
      count: '70+ Produits',
      countFr: '70+ Produits',
      image: 'https://placeholder.com/600x450/6b46c1/ffffff?text=Category+JJ',
      href: 'products.html?cat=jiujitsu'
    },
    {
      id: 'kickboxing',
      name: 'KICKBOXING',
      nameFr: 'KICKBOXING',
      count: '60+ Produits',
      countFr: '60+ Produits',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&h=450&fit=crop',
      href: 'products.html?cat=kickboxing'
    }
  ];

  const featuredProductsData = [
    {
      id: 1,
      name: 'Gants MMA Pro Fight',
      nameFr: 'Gants MMA Pro Fight',
      discipline: 'MMA',
      price: 899,
      originalPrice: 1199,
      rating: 4.8,
      reviews: 124,
      badge: 'sale',
      image: 'https://placeholder.com/800x800/e83e3e/ffffff?text=Product+Image?w=400&h=400&fit=crop',
      href: 'product.html?id=1'
    },
    {
      id: 2,
      name: 'Protège-tibias Muay Thai Elite',
      nameFr: 'Protège-tibias Muay Thai Elite',
      discipline: 'MUAY THAI',
      price: 649,
      originalPrice: null,
      rating: 4.9,
      reviews: 89,
      badge: 'bestseller',
      image: 'https://placeholder.com/800x800/009cde/ffffff?text=Product+Image-846e7d193883?w=400&h=400&fit=crop',
      href: 'product.html?id=2'
    },
    {
      id: 3,
      name: 'Gants Boxe 16oz Competition',
      nameFr: 'Gants Boxe 16oz Competition',
      discipline: 'BOXE',
      price: 799,
      originalPrice: 999,
      rating: 4.7,
      reviews: 156,
      badge: 'sale',
      image: 'https://placeholder.com/800x800/1a1a1f/ffffff?text=Product+Image?w=400&h=400&fit=crop',
      href: 'product.html?id=3'
    },
    {
      id: 4,
      name: 'Kimono JJB Compétition',
      nameFr: 'Kimono JJB Compétition',
      discipline: 'JIU-JITSU',
      price: 1299,
      originalPrice: null,
      rating: 4.9,
      reviews: 67,
      badge: 'new',
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=400&fit=crop',
      href: 'product.html?id=4'
    },
    {
      id: 5,
      name: 'Sac de Frappe 120cm',
      nameFr: 'Sac de Frappe 120cm',
      discipline: 'ENTRAÎNEMENT',
      price: 1499,
      originalPrice: 1899,
      rating: 4.6,
      reviews: 203,
      badge: 'sale',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=400&fit=crop',
      href: 'product.html?id=5'
    },
    {
      id: 6,
      name: 'Bandages Boxe 4.5m Lot de 2',
      nameFr: 'Bandages Boxe 4.5m Lot de 2',
      discipline: 'BOXE',
      price: 149,
      originalPrice: 199,
      rating: 4.8,
      reviews: 312,
      badge: 'bestseller',
      image: 'https://placeholder.com/800x800/e83e3e/ffffff?text=Product+Image?w=400&h=400&fit=crop',
      href: 'product.html?id=6'
    },
    {
      id: 7,
      name: 'Protège-dents Gel Fit',
      nameFr: 'Protège-dents Gel Fit',
      discipline: 'TOUTES',
      price: 199,
      originalPrice: null,
      rating: 4.5,
      reviews: 78,
      badge: 'new',
      image: 'https://placeholder.com/800x800/009cde/ffffff?text=Product+Image-846e7d193883?w=400&h=400&fit=crop',
      href: 'product.html?id=7'
    },
    {
      id: 8,
      name: 'Short MMA Fight Short',
      nameFr: 'Short MMA Fight Short',
      discipline: 'MMA',
      price: 349,
      originalPrice: 449,
      rating: 4.7,
      reviews: 145,
      badge: 'sale',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=400&fit=crop',
      href: 'product.html?id=8'
    }
  ];

  /* ========================================
     DOM ELEMENTS CACHE
     ======================================== */
  const elements = {};

  function cacheElements() {
    // Navigation
    elements.mobileNavToggle = document.getElementById('mobileNavToggle');
    elements.mobileNav = document.getElementById('mobileNav');
    elements.mobileNavClose = document.getElementById('mobileNavClose');
    elements.mobileNavOverlay = document.getElementById('mobileNavOverlay');
    elements.mobileDropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');
    elements.navDropdowns = document.querySelectorAll('.nav-dropdown');

    // Language
    elements.langToggle = document.getElementById('langToggle');
    elements.mobileLangToggle = document.getElementById('mobileLangToggle');

    // Hero
    elements.heroParticles = document.getElementById('heroParticles');
    elements.statNumbers = document.querySelectorAll('.stat-number');

    // Categories
    elements.categoriesGrid = document.getElementById('categoriesGrid');

    // Carousel
    elements.carouselTrack = document.getElementById('carouselTrack');
    elements.carouselPrev = document.getElementById('carouselPrev');
    elements.carouselNext = document.getElementById('carouselNext');

    // Newsletter
    elements.newsletterForm = document.getElementById('newsletterForm');
    elements.emailInput = document.getElementById('email');

    // Cart
    elements.cartCount = document.getElementById('cartCount');

    // Back to top
    elements.backToTop = document.getElementById('backToTop');
  }

  /* ========================================
     UTILITY FUNCTIONS
     ======================================== */
  function $(selector, context = document) {
    return context.querySelector(selector);
  }

  function $$(selector, context = document) {
    return Array.from(context.querySelectorAll(selector));
  }

  function formatNumber(num) {
    return new Intl.NumberFormat(state.lang === 'ar' ? 'ar-MA' : 'fr-MA').format(num);
  }

  function setLangAttribute(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('lang-fr', lang === 'fr');
    state.lang = lang;
    localStorage.setItem('combatArenaLang', lang);
  }

  function getTranslation(key, lang = state.lang) {
    const translations = {
      ar: {
        'VIEW_COLLECTION': 'VOIR LA COLLECTION',
        'SPECIAL_OFFERS': 'OFFRES SPÉCIALES',
        'PRODUCTS': 'Produits',
        'CITIES': 'Villes desservies',
        'DELIVERY': 'Livraison 48h',
        'AUTHENTIC': '% Authentique',
        'CHOOSE_WEAPON': 'CHOISISSEZ VOTRE ARME',
        'EACH_DISCIPLINE': 'Chaque discipline demande son équipement. Trouvez le vôtre.',
        'FEATURED_PRODUCTS': 'PRODUITS VEDETTES',
        'BEST_SELLERS': 'Nos best-sellers, choisis par les combattants',
        'VIEW_ALL': 'VOIR TOUS',
        'JOIN_LEGEND': 'REJOIGNEZ LA LÉGENDE',
        'EARLY_ACCESS': 'Accès anticipé aux drops, codes promo exclusifs, conseils d\'entraînement.',
        'SUBSCRIBE': 'S\'INSCRIRE',
        'NO_SPAM': 'Pas de spam. Désinscription en 1 clic.',
        'PRIVACY': 'Politique de confidentialité',
        'FREE_SHIPPING': 'Livraison gratuite au Maroc dès 500 MAD | Paiement à la livraison disponible',
        'DISCIPLINES': 'DISCIPLINES',
        'ALL_PRODUCTS': 'TOUS LES PRODUITS',
        'PROMOS': 'PROMOS',
        'ABOUT': 'À PROPOS',
        'CONTACT': 'CONTACT',
        'HOME': 'Accueil',
        'QUICK_LINKS': 'LIENS RAPIDES',
        'CUSTOMER_SERVICE': 'SERVICE CLIENT',
        'SHIPPING_RETURNS': 'Livraison & Retours',
        'FAQ': 'FAQ',
        'TRACK_ORDER': 'Suivre ma commande',
        'SIZE_GUIDE': 'Guide des tailles',
        'COPYRIGHT': '© 2025 Combat Arena Maroc. Tous droits réservés.',
        'TERMS': 'CGV',
        'LEGAL': 'Mentions légales',
        'PAYMENTS': 'Paiements :',
        'CASH_ON_DELIVERY': 'Espèces à la livraison',
        'SEARCH_PLACEHOLDER': 'Rechercher gants, protèges, vêtements...',
        'EMAIL_PLACEHOLDER': 'votre@email.ma',
        'INVALID_EMAIL': 'Veuillez entrer un email valide',
        'SUBSCRIBED': 'Inscription réussie ! Bienvenue dans la légende.',
        'ALREADY_SUBSCRIBED': 'Cet email est déjà inscrit.',
        'ERROR_OCCURRED': 'Une erreur est survenue. Réessayez plus tard.'
      },
      fr: {
        'VIEW_COLLECTION': 'VOIR LA COLLECTION',
        'SPECIAL_OFFERS': 'OFFRES SPÉCIALES',
        'PRODUCTS': 'Produits',
        'CITIES': 'Villes desservies',
        'DELIVERY': 'Livraison 48h',
        'AUTHENTIC': '% Authentique',
        'CHOOSE_WEAPON': 'CHOISISSEZ VOTRE ARME',
        'EACH_DISCIPLINE': 'Chaque discipline demande son équipement. Trouvez le vôtre.',
        'FEATURED_PRODUCTS': 'PRODUITS VEDETTES',
        'BEST_SELLERS': 'Nos best-sellers, choisis par les combattants',
        'VIEW_ALL': 'VOIR TOUS',
        'JOIN_LEGEND': 'REJOIGNEZ LA LÉGENDE',
        'EARLY_ACCESS': 'Accès anticipé aux drops, codes promo exclusifs, conseils d\'entraînement.',
        'SUBSCRIBE': 'S\'INSCRIRE',
        'NO_SPAM': 'Pas de spam. Désinscription en 1 clic.',
        'PRIVACY': 'Politique de confidentialité',
        'FREE_SHIPPING': 'Livraison gratuite au Maroc dès 500 MAD | Paiement à la livraison disponible',
        'DISCIPLINES': 'DISCIPLINES',
        'ALL_PRODUCTS': 'TOUS LES PRODUITS',
        'PROMOS': 'PROMOS',
        'ABOUT': 'À PROPOS',
        'CONTACT': 'CONTACT',
        'HOME': 'Accueil',
        'QUICK_LINKS': 'LIENS RAPIDES',
        'CUSTOMER_SERVICE': 'SERVICE CLIENT',
        'SHIPPING_RETURNS': 'Livraison & Retours',
        'FAQ': 'FAQ',
        'TRACK_ORDER': 'Suivre ma commande',
        'SIZE_GUIDE': 'Guide des tailles',
        'COPYRIGHT': '© 2025 Combat Arena Maroc. Tous droits réservés.',
        'TERMS': 'CGV',
        'LEGAL': 'Mentions légales',
        'PAYMENTS': 'Paiements :',
        'CASH_ON_DELIVERY': 'Espèces à la livraison',
        'SEARCH_PLACEHOLDER': 'Rechercher gants, protèges, vêtements...',
        'EMAIL_PLACEHOLDER': 'votre@email.ma',
        'INVALID_EMAIL': 'Veuillez entrer un email valide',
        'SUBSCRIBED': 'Inscription réussie ! Bienvenue dans la légende.',
        'ALREADY_SUBSCRIBED': 'Cet email est déjà inscrit.',
        'ERROR_OCCURRED': 'Une erreur est survenue. Réessayez plus tard.'
      }
    };
    return translations[lang]?.[key] || translations.fr[key] || key;
  }

  /* ========================================
     LANGUAGE TOGGLE
     ======================================== */
  function initLanguageToggle() {
    const savedLang = localStorage.getItem('combatArenaLang');
    if (savedLang) {
      setLangAttribute(savedLang);
    }
    updateLanguageUI();

    function handleLangToggle() {
      const newLang = state.lang === 'ar' ? 'fr' : 'ar';
      setLangAttribute(newLang);
      updateLanguageUI();
      updateAllTextContent();
    }

    elements.langToggle?.addEventListener('click', handleLangToggle);
    elements.mobileLangToggle?.addEventListener('click', handleLangToggle);
  }

  function updateLanguageUI() {
    const isArabic = state.lang === 'ar';
    $$('.lang-current').forEach(el => el.textContent = isArabic ? 'AR' : 'FR');
    $$('.lang-other').forEach(el => el.textContent = isArabic ? 'FR' : 'AR');
    $$('.lang-divider').forEach(el => el.textContent = '/');

    // Update placeholder texts
    if (elements.searchInput) elements.searchInput.placeholder = getTranslation('SEARCH_PLACEHOLDER');
    if (elements.emailInput) elements.emailInput.placeholder = getTranslation('EMAIL_PLACEHOLDER');
  }

  function updateAllTextContent() {
    // Hero
    $('.hero-cta .btn-primary span')?.textContent = getTranslation('VIEW_COLLECTION');
    $('.hero-cta .btn-secondary span')?.textContent = getTranslation('SPECIAL_OFFERS');

    // Stats labels
    $$('.stat-label').forEach((el, i) => {
      const keys = ['PRODUCTS', 'CITIES', 'DELIVERY', 'AUTHENTIC'];
      el.textContent = getTranslation(keys[i]);
    });

    // Sections
    $('#categories-title')?.textContent = getTranslation('CHOOSE_WEAPON');
    $('.categories .section-subtitle')?.textContent = getTranslation('EACH_DISCIPLINE');
    $('#featured-title')?.textContent = getTranslation('FEATURED_PRODUCTS');
    $('.featured-products .section-subtitle')?.textContent = getTranslation('BEST_SELLERS');
    $('.featured-products .btn-outline')?.textContent = getTranslation('VIEW_ALL');

    // Newsletter
    $('#newsletter-title')?.textContent = getTranslation('JOIN_LEGEND');
    $('.newsletter-text p')?.textContent = getTranslation('EARLY_ACCESS');
    $('.newsletter-form .btn span')?.textContent = getTranslation('SUBSCRIBE');
    $('.newsletter-consent')?.innerHTML = `${getTranslation('NO_SPAM')} <a href="privacy.html">${getTranslation('PRIVACY')}</a>`;

    // Announcement
    $('.announcement-text')?.textContent = getTranslation('FREE_SHIPPING');

    // Mobile nav
    $$('.mobile-dropdown-toggle').forEach(el => {
      const span = el.querySelector('span');
      if (span) span.textContent = ` ${getTranslation('DISCIPLINES')} ▼`;
    });

    // Nav links
    const navLinks = {
      'index.html': getTranslation('HOME'),
      'products.html': getTranslation('ALL_PRODUCTS'),
      'offers.html': getTranslation('PROMOS'),
      'about.html': getTranslation('ABOUT'),
      'contact.html': getTranslation('CONTACT')
    };
    Object.entries(navLinks).forEach(([href, text]) => {
      $$(`a[href="${href}"]`).forEach(el => {
        if (!el.closest('.dropdown-menu') && !el.closest('.mobile-dropdown-menu')) {
          el.textContent = text;
        }
      });
    });

    // Footer
    $('.copyright')?.textContent = getTranslation('COPYRIGHT');
    $$('.footer-legal a').forEach((el, i) => {
      const keys = ['TERMS', 'PRIVACY', 'LEGAL'];
      el.textContent = getTranslation(keys[i]);
    });
    $('.payment-label')?.textContent = getTranslation('PAYMENTS');
    $('.payment-cod')?.textContent = getTranslation('CASH_ON_DELIVERY');

    // Footer nav headers
    $$('.footer-nav h4').forEach((el, i) => {
      const keys = ['QUICK_LINKS', 'DISCIPLINES', 'CUSTOMER_SERVICE'];
      if (i < 3) el.textContent = getTranslation(keys[i]);
    });

    // Categories re-render
    renderCategories();
    // Products re-render
    renderFeaturedProducts();
  }

  /* ========================================
     MOBILE NAVIGATION
     ======================================== */
  function initMobileNav() {
    function openMobileNav() {
      elements.mobileNav.classList.add('open');
      elements.mobileNavOverlay.classList.add('open');
      elements.mobileNavToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      state.isMobileNavOpen = true;
    }

    function closeMobileNav() {
      elements.mobileNav.classList.remove('open');
      elements.mobileNavOverlay.classList.remove('open');
      elements.mobileNavToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      state.isMobileNavOpen = false;
      // Close all mobile dropdowns
      $$('.mobile-dropdown').forEach(dd => dd.classList.remove('open'));
    }

    elements.mobileNavToggle?.addEventListener('click', () => {
      if (state.isMobileNavOpen) closeMobileNav();
      else openMobileNav();
    });

    elements.mobileNavClose?.addEventListener('click', closeMobileNav);
    elements.mobileNavOverlay?.addEventListener('click', closeMobileNav);

    // Mobile dropdown toggles
    elements.mobileDropdownToggles?.forEach(btn => {
      btn.addEventListener('click', function() {
        const dropdown = this.closest('.mobile-dropdown');
        dropdown.classList.toggle('open');
      });
    });

    // Close on link click
    $$('.mobile-nav-menu a').forEach(link => {
      link.addEventListener('click', closeMobileNav);
    });

    // ESC key
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && state.isMobileNavOpen) closeMobileNav();
    });
  }

  /* ========================================
     DESKTOP DROPDOWN
     ======================================== */
  function initDesktopDropdowns() {
    elements.navDropdowns?.forEach(dropdown => {
      dropdown.addEventListener('mouseenter', () => {
        state.isDropdownOpen = true;
      });
      dropdown.addEventListener('mouseleave', () => {
        state.isDropdownOpen = false;
      });
    });

    // Keyboard support
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && state.isDropdownOpen) {
        $$('.nav-dropdown').forEach(dd => {
          const toggle = dd.querySelector('.dropdown-toggle');
          if (toggle) toggle.blur();
        });
      }
    });
  }

  /* ========================================
     HERO PARTICLES
     ======================================== */
  function initHeroParticles() {
    if (!elements.heroParticles) return;

    // Clear existing
    elements.heroParticles.innerHTML = '';

    for (let i = 0; i < config.particlesCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.cssText = `
        left: ${Math.random() * 100}%;
        animation-delay: ${Math.random() * 8}s;
        animation-duration: ${8 + Math.random() * 4}s;
        background: ${Math.random() > 0.5 ? 'var(--ufc-red)' : 'var(--ufc-gold)'};
        width: ${2 + Math.random() * 4}px;
        height: ${2 + Math.random() * 4}px;
      `;
      elements.heroParticles.appendChild(particle);
    }
  }

  /* ========================================
     STATS COUNTER ANIMATION
     ======================================== */
  function initStatsCounter() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5, rootMargin: '0px' });

    elements.statNumbers.forEach(stat => {
      observer.observe(stat);
    });
  }

  function animateCounter(element) {
    const target = parseInt(element.dataset.count, 10);
    const duration = config.statsDuration;
    const startTime = performance.now();
    const isArabic = state.lang === 'ar';

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Easing: easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(eased * target);
      element.textContent = formatNumber(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = formatNumber(target);
      }
    }

    requestAnimationFrame(update);
  }

  /* ========================================
     CATEGORIES GRID
     ======================================== */
  function renderCategories() {
    if (!elements.categoriesGrid) return;

    elements.categoriesGrid.innerHTML = categoriesData.map(cat => `
      <article class="category-card" data-category="${cat.id}">
        <img
          src="${cat.image}"
          alt="${state.lang === 'ar' ? cat.name : cat.nameFr}"
          class="category-image"
          loading="lazy"
        >
        <div class="category-overlay">
          <h3 class="category-name">${state.lang === 'ar' ? cat.name : cat.nameFr}</h3>
          <span class="category-count">${state.lang === 'ar' ? cat.count : cat.countFr}</span>
        </div>
        <a href="${cat.href}" class="category-arrow" aria-label="${state.lang === 'ar' ? 'Voir ' + cat.name : 'Voir ' + cat.nameFr}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </article>
    `).join('');
  }

  /* ========================================
     FEATURED PRODUCTS CAROUSEL
     ======================================== */
  function renderFeaturedProducts() {
    if (!elements.carouselTrack) return;

    elements.carouselTrack.innerHTML = featuredProductsData.map(product => `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-image-wrapper">
          <img
            src="${product.image}"
            alt="${state.lang === 'ar' ? product.name : product.nameFr}"
            class="product-image"
            loading="lazy"
          >
          ${product.badge ? `<span class="product-badge badge-${product.badge}">${getBadgeText(product.badge)}</span>` : ''}
          <button class="product-quick-view" data-product-id="${product.id}" aria-label="Vue rapide">
            VUE RAPIDE
          </button>
        </div>
        <div class="product-info">
          <span class="product-discipline">${product.discipline}</span>
          <h3 class="product-name">${state.lang === 'ar' ? product.name : product.nameFr}</h3>
          <div class="product-price">
            <span class="price-current">${formatNumber(product.price)} MAD</span>
            ${product.originalPrice ? `<span class="price-original">${formatNumber(product.originalPrice)} MAD</span>` : ''}
          </div>
          <div class="product-rating">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <span>${product.rating}</span>
            <span class="rating-count">(${product.reviews})</span>
          </div>
        </div>
      </article>
    `).join('');

    // Re-init carousel after render
    initCarousel();
  }

  function getBadgeText(badge) {
    const texts = {
      sale: state.lang === 'ar' ? 'PROMO' : 'PROMO',
      new: state.lang === 'ar' ? 'NOUVEAU' : 'NOUVEAU',
      bestseller: state.lang === 'ar' ? 'BEST-SELLER' : 'BEST-SELLER'
    };
    return texts[badge] || badge.toUpperCase();
  }

  function initCarousel() {
    const track = elements.carouselTrack;
    const cards = $$('.product-card', track);
    if (!cards.length) return;

    let currentIndex = 0;
    let autoPlayTimer = null;
    const cardWidth = 304; // 280px + 24px gap
    const visibleCount = getVisibleCardCount();
    const maxIndex = Math.max(0, cards.length - visibleCount);

    function getVisibleCardCount() {
      const containerWidth = track.parentElement.clientWidth;
      return Math.max(1, Math.floor(containerWidth / cardWidth));
    }

    function updateCarousel() {
      const translateX = -currentIndex * cardWidth;
      track.style.transform = `translateX(${translateX}px)`;

      elements.carouselPrev.disabled = currentIndex === 0;
      elements.carouselNext.disabled = currentIndex >= maxIndex;
    }

    function next() {
      if (currentIndex < maxIndex) {
        currentIndex++;
      } else {
        currentIndex = 0; // Loop
      }
      updateCarousel();
    }

    function prev() {
      if (currentIndex > 0) {
        currentIndex--;
      } else {
        currentIndex = maxIndex; // Loop
      }
      updateCarousel();
    }

    function startAutoPlay() {
      stopAutoPlay();
      autoPlayTimer = setInterval(next, config.carouselAutoPlayDelay);
    }

    function stopAutoPlay() {
      if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
    }

    // Button events
    elements.carouselNext?.addEventListener('click', () => {
      next();
      stopAutoPlay();
      startAutoPlay();
    });

    elements.carouselPrev?.addEventListener('click', () => {
      prev();
      stopAutoPlay();
      startAutoPlay();
    });

    // Touch/Swipe support
    let touchStartX = 0;
    let touchStartIndex = 0;
    let isDragging = false;

    track.addEventListener('touchstart', e => {
      touchStartX = e.touches[0].clientX;
      touchStartIndex = currentIndex;
      isDragging = true;
      stopAutoPlay();
      track.style.transition = 'none';
    }, { passive: true });

    track.addEventListener('touchmove', e => {
      if (!isDragging) return;
      const deltaX = e.touches[0].clientX - touchStartX;
      const translateX = -touchStartIndex * cardWidth + deltaX;
      track.style.transform = `translateX(${translateX}px)`;
    }, { passive: true });

    track.addEventListener('touchend', e => {
      if (!isDragging) return;
      isDragging = false;
      track.style.transition = 'transform 0.3s ease';

      const deltaX = e.changedTouches[0].clientX - touchStartX;
      const threshold = 50;

      if (Math.abs(deltaX) > threshold) {
        if (deltaX < 0) next();
        else prev();
      } else {
        updateCarousel();
      }
      startAutoPlay();
    });

    // Mouse drag support (desktop)
    let mouseStartX = 0;
    let mouseStartIndex = 0;
    let isMouseDown = false;

    track.addEventListener('mousedown', e => {
      if (e.button !== 0) return;
      isMouseDown = true;
      mouseStartX = e.clientX;
      mouseStartIndex = currentIndex;
      stopAutoPlay();
      track.style.transition = 'none';
      track.style.cursor = 'grabbing';
      e.preventDefault();
    });

    window.addEventListener('mousemove', e => {
      if (!isMouseDown) return;
      const deltaX = e.clientX - mouseStartX;
      const translateX = -mouseStartIndex * cardWidth + deltaX;
      track.style.transform = `translateX(${translateX}px)`;
    });

    window.addEventListener('mouseup', e => {
      if (!isMouseDown) return;
      isMouseDown = false;
      track.style.transition = 'transform 0.3s ease';
      track.style.cursor = 'grab';

      const deltaX = e.clientX - mouseStartX;
      const threshold = 50;

      if (Math.abs(deltaX) > threshold) {
        if (deltaX < 0) next();
        else prev();
      } else {
        updateCarousel();
      }
      startAutoPlay();
    });

    // Pause on hover
    track.parentElement.addEventListener('mouseenter', stopAutoPlay);
    track.parentElement.addEventListener('mouseleave', startAutoPlay);

    // Resize handler
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const newVisibleCount = getVisibleCardCount();
        const newMaxIndex = Math.max(0, cards.length - newVisibleCount);
        if (currentIndex > newMaxIndex) currentIndex = newMaxIndex;
        updateCarousel();
      }, 100);
    });

    // Quick view buttons
    $$('.product-quick-view', track).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const productId = parseInt(btn.dataset.productId, 10);
        openQuickViewModal(productId);
      });
    });

    // Initialize
    updateCarousel();
    startAutoPlay();
  }

  /* ========================================
     NEWSLETTER FORM
     ======================================== */
  function initNewsletterForm() {
    if (!elements.newsletterForm) return;

    elements.newsletterForm.addEventListener('submit', async function(e) {
      e.preventDefault();

      const email = elements.emailInput.value.trim();
      const errorEl = elements.emailInput.parentElement.querySelector('.form-error');

      // Validate
      if (!isValidEmail(email)) {
        showFieldError(elements.emailInput, getTranslation('INVALID_EMAIL'));
        return;
      }

      clearFieldError(elements.emailInput);

      // Simulate API call
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.querySelector('span').textContent;
      submitBtn.disabled = true;
      submitBtn.querySelector('span').textContent = '...';

      try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Check if already subscribed (mock)
        const subscribedEmails = JSON.parse(localStorage.getItem('combatArenaSubscribers') || '[]');
        if (subscribedEmails.includes(email.toLowerCase())) {
          showToast(getTranslation('ALREADY_SUBSCRIBED'), 'warning');
        } else {
          subscribedEmails.push(email.toLowerCase());
          localStorage.setItem('combatArenaSubscribers', JSON.stringify(subscribedEmails));
          showToast(getTranslation('SUBSCRIBED'), 'success');
          elements.newsletterForm.reset();
        }
      } catch {
        showToast(getTranslation('ERROR_OCCURRED'), 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = originalText;
      }
    });

    // Real-time validation
    elements.emailInput.addEventListener('input', function() {
      if (this.value && isValidEmail(this.value.trim())) {
        clearFieldError(this);
      }
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showFieldError(input, message) {
    const formGroup = input.closest('.form-group');
    const errorEl = formGroup.querySelector('.form-error');
    input.style.borderColor = 'var(--ufc-red)';
    if (errorEl) errorEl.textContent = message;
    input.setAttribute('aria-invalid', 'true');
  }

  function clearFieldError(input) {
    const formGroup = input.closest('.form-group');
    const errorEl = formGroup.querySelector('.form-error');
    input.style.borderColor = '';
    if (errorEl) errorEl.textContent = '';
    input.removeAttribute('aria-invalid');
  }

  /* ========================================
     CART COUNT PERSISTENCE
     ======================================== */
  function initCartCount() {
    const saved = localStorage.getItem('combatArenaCartCount');
    if (saved) {
      state.cartCount = parseInt(saved, 10) || 0;
    }
    updateCartCountDisplay();
  }

  function updateCartCountDisplay() {
    if (elements.cartCount) {
      elements.cartCount.textContent = state.cartCount;
      elements.cartCount.style.display = state.cartCount > 0 ? 'flex' : 'none';
    }
  }

  // Expose for other pages
  window.CombatArena = window.CombatArena || {};
  window.CombatArena.addToCart = function(count = 1) {
    state.cartCount += count;
    localStorage.setItem('combatArenaCartCount', state.cartCount.toString());
    updateCartCountDisplay();
    showToast(`${count} article${count > 1 ? 's' : ''} ajouté${count > 1 ? 's' : ''} au panier`, 'success');
  };

  window.CombatArena.setCartCount = function(count) {
    state.cartCount = Math.max(0, count);
    localStorage.setItem('combatArenaCartCount', state.cartCount.toString());
    updateCartCountDisplay();
  };

  /* ========================================
     BACK TO TOP
     ======================================== */
  function initBackToTop() {
    if (!elements.backToTop) return;

    const scrollThreshold = 300;

    function toggleBackToTop() {
      if (window.scrollY > scrollThreshold) {
        elements.backToTop.classList.add('visible');
        elements.backToTop.hidden = false;
      } else {
        elements.backToTop.classList.remove('visible');
        elements.backToTop.hidden = true;
      }
    }

    window.addEventListener('scroll', toggleBackToTop, { passive: true });

    elements.backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Initial check
    toggleBackToTop();
  }

  /* ========================================
     TOAST NOTIFICATIONS
     ======================================== */
  function createToastContainer() {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(message, type = 'info', duration = config.toastDuration) {
    const container = createToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
      success: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
      error: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
      warning: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
      info: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
    };

    toast.innerHTML = `
      ${icons[type] || icons.info}
      <span class="toast-message">${message}</span>
      <button class="toast-close" aria-label="Fermer">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    `;

    container.appendChild(toast);

    // Auto remove
    const timeout = setTimeout(() => removeToast(toast), duration);

    // Close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
      clearTimeout(timeout);
      removeToast(toast);
    });

    // Pause on hover
    toast.addEventListener('mouseenter', () => clearTimeout(timeout));
    toast.addEventListener('mouseleave', () => {
      const newTimeout = setTimeout(() => removeToast(toast), 2000);
      toast.dataset.timeout = newTimeout;
    });
  }

  function removeToast(toast) {
    toast.style.animation = 'toastIn 0.3s ease-out reverse';
    setTimeout(() => toast.remove(), 300);
  }

  // Expose globally
  window.CombatArena.showToast = showToast;

  /* ========================================
     MODAL SYSTEM (Quick View)
     ======================================== */
  function initModalSystem() {
    // Create modal container
    if (!document.querySelector('.modal-overlay')) {
      const overlay = document.createElement('div');
      overlay.className = 'modal-overlay';
      overlay.innerHTML = `
        <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div class="modal-header">
            <h2 class="modal-title" id="modal-title">Vue rapide</h2>
            <button class="modal-close" aria-label="Fermer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <div class="modal-body"></div>
          <div class="modal-footer">
            <button class="btn btn-secondary modal-close-btn">FERMER</button>
            <button class="btn btn-primary modal-add-cart">AJOUTER AU PANIER</button>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);

      // Close handlers
      const closeModal = () => {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleKeydown);
      };

      overlay.querySelector('.modal-close').addEventListener('click', closeModal);
      overlay.querySelector('.modal-close-btn').addEventListener('click', closeModal);
      overlay.addEventListener('click', e => {
        if (e.target === overlay) closeModal();
      });

      const handleKeydown = e => {
        if (e.key === 'Escape') closeModal();
      };

      // Add to cart from modal
      overlay.querySelector('.modal-add-cart').addEventListener('click', () => {
        const productId = parseInt(overlay.dataset.productId, 10);
        if (productId) {
          window.CombatArena.addToCart(1);
          closeModal();
        }
      });
    }
  }

  function openQuickViewModal(productId) {
    const product = featuredProductsData.find(p => p.id === productId);
    if (!product) return;

    const overlay = document.querySelector('.modal-overlay');
    const body = overlay.querySelector('.modal-body');

    overlay.dataset.productId = productId;
    overlay.querySelector('.modal-title').textContent = state.lang === 'ar' ? product.name : product.nameFr;

    body.innerHTML = `
      <div class="quick-view-grid">
        <div class="quick-view-image">
          <img src="${product.image}" alt="${state.lang === 'ar' ? product.name : product.nameFr}">
          ${product.badge ? `<span class="product-badge badge-${product.badge}">${getBadgeText(product.badge)}</span>` : ''}
        </div>
        <div class="quick-view-info">
          <span class="product-discipline">${product.discipline}</span>
          <h3>${state.lang === 'ar' ? product.name : product.nameFr}</h3>
          <div class="product-price">
            <span class="price-current">${formatNumber(product.price)} MAD</span>
            ${product.originalPrice ? `<span class="price-original">${formatNumber(product.originalPrice)} MAD</span>` : ''}
          </div>
          <div class="product-rating">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <span>${product.rating}</span>
            <span class="rating-count">(${product.reviews} avis)</span>
          </div>
          <p class="quick-view-desc">Équipement professionnel conçu pour les combattants exigeants. Matériaux premium, durabilité maximale, performance garantie.</p>
          <div class="quick-view-actions">
            <div class="quantity-selector">
              <label>Quantité</label>
              <div class="qty-controls">
                <button class="qty-btn qty-minus" aria-label="Diminuer">−</button>
                <input type="number" class="qty-input" value="1" min="1" max="99" aria-label="Quantité">
                <button class="qty-btn qty-plus" aria-label="Augmenter">+</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Quantity controls
    const qtyInput = body.querySelector('.qty-input');
    body.querySelector('.qty-minus')?.addEventListener('click', () => {
      qtyInput.value = Math.max(1, parseInt(qtyInput.value) - 1);
    });
    body.querySelector('.qty-plus')?.addEventListener('click', () => {
      qtyInput.value = Math.min(99, parseInt(qtyInput.value) + 1);
    });

    // Update add to cart to use quantity
    const addBtn = overlay.querySelector('.modal-add-cart');
    const newAddBtn = addBtn.cloneNode(true);
    addBtn.parentNode.replaceChild(newAddBtn, addBtn);
    newAddBtn.addEventListener('click', () => {
      const qty = parseInt(qtyInput.value, 10) || 1;
      window.CombatArena.addToCart(qty);
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    });

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeydown);

    // Focus trap
    const focusable = overlay.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const firstFocusable = focusable[0];
    const lastFocusable = focusable[focusable.length - 1];

    function handleKeydown(e) {
      if (e.key === 'Escape') {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleKeydown);
      } else if (e.key === 'Tab') {
        if (e.shiftKey && document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        } else if (!e.shiftKey && document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    }

    firstFocusable?.focus();
  }

  /* ========================================
     HEADER SCROLL EFFECT
     ======================================== */
  function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastScrollY = 0;
    const threshold = 100;

    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > threshold) {
        header.style.boxShadow = 'var(--shadow-md)';
        header.style.borderBottomColor = 'var(--ufc-gray-border)';
      } else {
        header.style.boxShadow = 'none';
        header.style.borderBottomColor = 'var(--ufc-black-border)';
      }

      lastScrollY = currentScrollY;
    }, { passive: true });
  }

  /* ========================================
     SMOOTH SCROLL FOR ANCHOR LINKS
     ======================================== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ========================================
     LAZY LOADING IMAGES
     ======================================== */
  function initLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) return; // Native support

    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.removeAttribute('loading');
          observer.unobserve(img);
        }
      });
    }, { rootMargin: '100px' });

    lazyImages.forEach(img => observer.observe(img));
  }

  /* ========================================
     PERFORMANCE: DEBOUNCE
     ======================================== */
  function debounce(fn, delay) {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  /* ========================================
     INITIALIZATION
     ======================================== */
  function init() {
    // Wait for DOM
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    cacheElements();

    // Core functionality
    initLanguageToggle();
    initMobileNav();
    initDesktopDropdowns();
    initHeroParticles();
    initStatsCounter();
    renderCategories();
    renderFeaturedProducts();
    initNewsletterForm();
    initCartCount();
    initBackToTop();
    initModalSystem();
    initHeaderScroll();
    initSmoothScroll();
    initLazyLoading();

    // Re-render on language change
    const originalSetLang = setLangAttribute;
    setLangAttribute = function(lang) {
      originalSetLang(lang);
      updateLanguageUI();
      updateAllTextContent();
    };

    console.log('Combat Arena Maroc initialized');
  }

  // Start
  init();

})();