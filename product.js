/* ========================================
   COMBAT ARENA MAROC - PRODUCT DETAIL PAGE
   Gallery, Variants, Reviews, Related Products, Recently Viewed
   ======================================== */

(function() {
  'use strict';

  /* ========================================
     STATE & CONFIGURATION
     ======================================== */
  const state = {
    product: null,
    currentImageIndex: 0,
    selectedVariants: {
      size: null,
      color: null,
      weight: null
    },
    quantity: 1,
    currentTab: 'description',
    reviews: [],
    reviewsPage: 1,
    reviewsPerPage: 5,
    relatedProducts: [],
    recentlyViewed: [],
    isZoomed: false
  };

  const config = {
    toastDuration: 4000,
    zoomThreshold: 50
  };

  /* ========================================
     DOM ELEMENTS CACHE
     ======================================== */
  const elements = {};

  function cacheElements() {
    // Gallery
    elements.mainImage = document.getElementById('mainImage');
    elements.mainImageWrapper = document.getElementById('mainImageWrapper');
    elements.zoomLens = document.getElementById('zoomLens');
    elements.zoomedImage = document.getElementById('zoomedImage');
    elements.zoomedImageImg = document.getElementById('zoomedImageImg');
    elements.galleryThumbs = document.getElementById('galleryThumbs');
    elements.galleryBadges = document.getElementById('galleryBadges');

    // Product info
    elements.productDiscipline = document.getElementById('productDiscipline');
    elements.productTitle = document.getElementById('productTitle');
    elements.ratingStars = document.getElementById('ratingStars');
    elements.ratingValue = document.getElementById('ratingValue');
    elements.ratingCount = document.getElementById('ratingCount');
    elements.priceCurrent = document.getElementById('priceCurrent');
    elements.priceOriginal = document.getElementById('priceOriginal');
    elements.priceSavings = document.getElementById('priceSavings');
    elements.savingsAmount = document.getElementById('savingsAmount');
    elements.productShortDesc = document.getElementById('productShortDesc');

    // Variants
    elements.sizeVariantGroup = document.getElementById('sizeVariantGroup');
    elements.sizeOptions = document.getElementById('sizeOptions');
    elements.colorVariantGroup = document.getElementById('colorVariantGroup');
    elements.colorOptions = document.getElementById('colorOptions');
    elements.weightVariantGroup = document.getElementById('weightVariantGroup');
    elements.weightOptions = document.getElementById('weightOptions');

    // Quantity
    elements.quantityInput = document.getElementById('quantityInput');
    elements.qtyMinus = document.getElementById('qtyMinus');
    elements.qtyPlus = document.getElementById('qtyPlus');
    elements.stockStatus = document.getElementById('stockStatus');

    // Actions
    elements.addToCartBtn = document.getElementById('addToCartBtn');
    elements.wishlistBtn = document.getElementById('wishlistBtn');

    // Tabs
    elements.tabsNav = document.getElementById('tabsNav');
    elements.tabPanels = document.querySelectorAll('.tab-panel');
    elements.tabBtns = document.querySelectorAll('.tab-btn');

    // Reviews
    elements.reviewsTabCount = document.getElementById('reviewsTabCount');
    elements.summaryScore = document.getElementById('summaryScore');
    elements.summaryStars = document.getElementById('summaryStars');
    elements.summaryBars = document.getElementById('summaryBars');
    elements.writeReviewBtn = document.getElementById('writeReviewBtn');
    elements.writeReviewSection = document.getElementById('writeReviewSection');
    elements.reviewForm = document.getElementById('reviewForm');
    elements.starRatingInput = document.getElementById('starRatingInput');
    elements.reviewRating = document.getElementById('reviewRating');
    elements.cancelReviewBtn = document.getElementById('cancelReviewBtn');
    elements.reviewsList = document.getElementById('reviewsList');
    elements.reviewsPagination = document.getElementById('reviewsPagination');

    // Related products
    elements.relatedTrack = document.getElementById('relatedTrack');
    elements.relatedPrev = document.getElementById('relatedPrev');
    elements.relatedNext = document.getElementById('relatedNext');

    // Recently viewed
    elements.recentlyViewedSection = document.getElementById('recentlyViewedSection');
    elements.recentlyGrid = document.getElementById('recentlyGrid');

    // Breadcrumb
    elements.breadcrumbCategory = document.getElementById('breadcrumbCategory');
    elements.breadcrumbProduct = document.getElementById('breadcrumbProduct');

    // Share
    elements.shareButtons = document.querySelectorAll('.share-btn');

    // Image zoom modal
    elements.imageZoomModal = document.getElementById('imageZoomModal');
    elements.closeImageZoomModal = document.getElementById('closeImageZoomModal');
    elements.zoomModalGallery = document.getElementById('zoomModalGallery');

    // Product description & specs
    elements.productDescription = document.getElementById('productDescription');
    elements.specsTable = document.querySelector('#specsTable tbody');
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
    const lang = document.documentElement.lang === 'ar' ? 'ar-MA' : 'fr-MA';
    return new Intl.NumberFormat(lang).format(num);
  }

  function formatCurrency(amount) {
    return formatNumber(amount) + ' MAD';
  }

  function getLang() {
    return document.documentElement.lang || 'ar';
  }

  function getTranslation(key) {
    const translations = {
      ar: {
        'OUT_OF_STOCK': 'Rupture de stock',
        'LOW_STOCK': 'Stock faible',
        'IN_STOCK': 'En stock',
        'ADD_TO_CART': 'AJOUTER AU PANIER',
        'ADDED_TO_CART': 'Ajouté au panier',
        'ADD_TO_WISHLIST': 'AJOUTER AUX FAVORIS',
        'ADDED_TO_WISHLIST': 'Ajouté aux favoris',
        'REMOVED_FROM_WISHLIST': 'Retiré des favoris',
        'SELECT_VARIANT': 'Veuillez sélectionner',
        'QUANTITY': 'Quantité',
        'DESCRIPTION': 'DESCRIPTION',
        'SPECIFICATIONS': 'SPÉCIFICATIONS',
        'REVIEWS': 'AVIS',
        'SHIPPING': 'LIVRAISON & RETOURS',
        'RELATED_PRODUCTS': 'VOUS AIMEREZ AUSSI',
        'RECENTLY_VIEWED': 'VUS RÉCEMMENT',
        'WRITE_REVIEW': 'Rédiger un avis',
        'CANCEL': 'Annuler',
        'SUBMIT_REVIEW': 'Publier l\'avis',
        'YOUR_RATING': 'Votre note',
        'REVIEW_TITLE': 'Titre de l\'avis',
        'REVIEW_CONTENT': 'Votre avis',
        'YOUR_NAME': 'Votre nom',
        'YOUR_EMAIL': 'Votre email',
        'VERIFIED_PURCHASE': 'J\'ai acheté ce produit (achat vérifié)',
        'NO_REVIEWS': 'Aucun avis pour le moment',
        'BE_FIRST_REVIEW': 'Soyez le premier à donner votre avis',
        'REVIEW_SUBMITTED': 'Avis soumis avec succès',
        'LOGIN_TO_REVIEW': 'Connectez-vous pour laisser un avis',
        'SHARE_FACEBOOK': 'Partager sur Facebook',
        'SHARE_TWITTER': 'Partager sur Twitter',
        'SHARE_WHATSAPP': 'Partager sur WhatsApp',
        'COPY_LINK': 'Copier le lien',
        'LINK_COPIED': 'Lien copié !',
        'IMAGE_ZOOM': 'Zoom image',
        'SKU': 'Référence',
        'BRAND': 'Marque',
        'WEIGHT': 'Poids',
        'MATERIALS': 'Matériaux',
        'CARE': 'Entretien',
        'ORIGIN': 'Origine',
        'WARRANTY': 'Garantie'
      },
      fr: {
        'OUT_OF_STOCK': 'Rupture de stock',
        'LOW_STOCK': 'Stock faible',
        'IN_STOCK': 'En stock',
        'ADD_TO_CART': 'AJOUTER AU PANIER',
        'ADDED_TO_CART': 'Ajouté au panier',
        'ADD_TO_WISHLIST': 'AJOUTER AUX FAVORIS',
        'ADDED_TO_WISHLIST': 'Ajouté aux favoris',
        'REMOVED_FROM_WISHLIST': 'Retiré des favoris',
        'SELECT_VARIANT': 'Veuillez sélectionner',
        'QUANTITY': 'Quantité',
        'DESCRIPTION': 'DESCRIPTION',
        'SPECIFICATIONS': 'SPÉCIFICATIONS',
        'REVIEWS': 'AVIS',
        'SHIPPING': 'LIVRAISON & RETOURS',
        'RELATED_PRODUCTS': 'VOUS AIMEREZ AUSSI',
        'RECENTLY_VIEWED': 'VUS RÉCEMMENT',
        'WRITE_REVIEW': 'Rédiger un avis',
        'CANCEL': 'Annuler',
        'SUBMIT_REVIEW': 'Publier l\'avis',
        'YOUR_RATING': 'Votre note',
        'REVIEW_TITLE': 'Titre de l\'avis',
        'REVIEW_CONTENT': 'Votre avis',
        'YOUR_NAME': 'Votre nom',
        'YOUR_EMAIL': 'Votre email',
        'VERIFIED_PURCHASE': 'J\'ai acheté ce produit (achat vérifié)',
        'NO_REVIEWS': 'Aucun avis pour le moment',
        'BE_FIRST_REVIEW': 'Soyez le premier à donner votre avis',
        'REVIEW_SUBMITTED': 'Avis soumis avec succès',
        'LOGIN_TO_REVIEW': 'Connectez-vous pour laisser un avis',
        'SHARE_FACEBOOK': 'Partager sur Facebook',
        'SHARE_TWITTER': 'Partager sur Twitter',
        'SHARE_WHATSAPP': 'Partager sur WhatsApp',
        'COPY_LINK': 'Copier le lien',
        'LINK_COPIED': 'Lien copié !',
        'IMAGE_ZOOM': 'Zoom image',
        'SKU': 'Référence',
        'BRAND': 'Marque',
        'WEIGHT': 'Poids',
        'MATERIALS': 'Matériaux',
        'CARE': 'Entretien',
        'ORIGIN': 'Origine',
        'WARRANTY': 'Garantie'
      }
    };
    const lang = getLang();
    return translations[lang]?.[key] || translations.fr[key] || key;
  }

  function debounce(fn, delay) {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  /* ========================================
     PRODUCT DATA LOADING
     ======================================== */
  function loadProductData() {
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
      // Redirect to products page if no ID
      window.location.href = 'products.html';
      return;
    }

    // Load from products.json (in production, this would be an API call)
    fetch('products.json')
      .then(res => res.json())
      .then(data => {
        // Find product by ID (support both numeric and string IDs)
        let product = data.products.find(p => p.id == productId || p.id === productId);

        // Fallback: generate mock product if not found
        if (!product) {
          product = generateMockProduct(productId);
        }

        state.product = product;
        initProductPage();
      })
      .catch(() => {
        // Fallback to mock data
        state.product = generateMockProduct(productId);
        initProductPage();
      });
  }

  function generateMockProduct(id) {
    // Generate consistent mock data based on ID
    const disciplines = ['mma', 'boxing', 'muaythai', 'jiujitsu', 'kickboxing'];
    const brands = ['Venum', 'Fairtex', 'Twins', 'Top King', 'RDX', 'Hayabusa', 'Cleto Reyes', 'Winning'];
    const discipline = disciplines[parseInt(id) % disciplines.length];
    const brand = brands[parseInt(id) % brands.length];
    const basePrice = 300 + (parseInt(id) * 73) % 1500;
    const hasOriginal = parseInt(id) % 3 === 0;
    const images = [
      'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=800&fit=crop'
    ];

    const disciplineLabels = {
      mma: { ar: 'MMA / GRAPPLING', fr: 'MMA / GRAPPLING' },
      boxing: { ar: 'BOXE ANGLAISE', fr: 'BOXE ANGLAISE' },
      muaythai: { ar: 'MUAY THAI', fr: 'MUAY THAI' },
      jiujitsu: { ar: 'JIU-JITSU BRÉSILIEN', fr: 'JIU-JITSU BRÉSILIEN' },
      kickboxing: { ar: 'KICKBOXING', fr: 'KICKBOXING' }
    };

    const productNames = {
      mma: ['Gants MMA Pro', 'Short MMA Fight', 'Rashguard Compression', 'Protège-tibias Gel', 'Cotte Mailles'],
      boxing: ['Gants Boxe 16oz', 'Bandages 4.5m', 'Casque Pro', 'Protège-dents', 'Poire de Vitesse'],
      muaythai: ['Gants Muay Thai', 'Short Traditionnel', 'Protège-tibias Elite', 'Pads Focus Mitts', 'Corde à Sauter'],
      jiujitsu: ['Kimono Compétition', 'Rashguard Long', 'Spats Compression', 'Ceinture Grade', 'Sac Kimono'],
      kickboxing: ['Gants Kickboxing 10oz', 'Protège-pieds', 'Short Pro', 'Sac Frappe 120cm', 'Protège-tibias Intégral']
    };

    const names = productNames[discipline] || productNames.mma;
    const name = names[parseInt(id) % names.length];
    const rating = 4.3 + (parseInt(id) * 0.13) % 0.7;
    const reviews = 10 + (parseInt(id) * 17) % 300;

    return {
      id: id,
      name: name,
      nameFr: name,
      discipline: discipline,
      disciplineLabel: disciplineLabels[discipline],
      brand: brand,
      price: basePrice,
      originalPrice: hasOriginal ? basePrice + 100 + (parseInt(id) * 50) % 400 : null,
      rating: Math.min(5, Math.round(rating * 10) / 10),
      reviews: reviews,
      badge: parseInt(id) % 4 === 0 ? 'sale' : (parseInt(id) % 4 === 1 ? 'new' : (parseInt(id) % 4 === 2 ? 'bestseller' : null)),
      images: images.slice(0, 3 + (parseInt(id) % 3)),
      colors: ['Noir', 'Noir/Or', 'Noir/Blanc', 'Rouge', 'Bleu'].slice(0, 2 + (parseInt(id) % 3)),
      sizes: ['S', 'M', 'L', 'XL'].slice(0, 2 + (parseInt(id) % 3)),
      weights: ['8oz', '10oz', '12oz', '14oz', '16oz'].slice(0, 2 + (parseInt(id) % 3)),
      stock: {
        'S': 10, 'M': 15, 'L': 8, 'XL': 5,
        'Noir': 12, 'Noir/Or': 8, 'Noir/Blanc': 10, 'Rouge': 5, 'Bleu': 7,
        '8oz': 10, '10oz': 15, '12oz': 20, '14oz': 8, '16oz': 5
      },
      description: getMockDescription(discipline),
      specifications: getMockSpecs(discipline),
      reviews: generateMockReviews(reviews, rating)
    };
  }

  function getMockDescription(discipline) {
    const descriptions = {
      mma: '<h3>Conçu pour les combattants</h3><p>Nos équipements MMA sont développés avec des athlètes professionnels pour offrir la meilleure performance dans l\'octogone. Matériaux premium, coutures renforcées, liberté de mouvement totale.</p><ul><li>Cuir véritable ou synthétique haute performance</li><li>Mousse multi-densité pour absorption des chocs</li><li>Paume ouverte pour le grappling</li><li>Pouce attaché pour la sécurité</li><li>Homologués IMMAF / UFC</li></ul><h3>Guide d\'entretien</h3><p>Essuyer après chaque utilisation. Laisser sécher à l\'air libre. Ne pas mettre en machine.</p>',
      boxing: '<h3>L\'art noble mérite le meilleur</h3><p>Gants de boxe anglaise fabriqués selon les traditions séculaires. Cuir sélectionné, rembourrage horsehair ou mousse injectée, protection optimale des métacarpes.</p><ul><li>Cuir de vachette premium ou Cleto Reyes authentique</li><li>Rembourrage traditionnel horsehair ou mousse IMF</li><li>Poignet large avec fermeture velcro sécurisée</li><li>Doublure anti-transpirante</li><li>Disponibles 8oz à 16oz</li></ul><h3>Choisir son poids</h3><p>10oz : compétition | 12oz : sparring léger | 14-16oz : entraînement intensif</p>',
      muaythai: '<h3>L\'art des 8 membres</h3><p>Équipements Muay Thai authentiques, conçus en Thaïlande par les meilleures marques. Paume ouverte pour le clinch, pouce attaché, mousse à absorption progressive.</p><ul><li>Cuir de buffle ou vachette premium</li><li>Design paume ouverte pour le clinch</li><li>Pouce attaché protection anti-entorse</li><li>Mousse multi-couches IMF Tech</li><li>Utilisés au Lumpinee & Rajadamnern</li></ul>',
      jiujitsu: '<h3>La douceur dans l\'efficacité</h3><p>Kimono et équipements JJB conformes aux standards IBJJF. Tissus ripstop ultra-résistants, renforts aux zones de friction, coupe adaptée au combat au sol.</p><ul><li>Coton perlé / ripstop / pearl weave</li><li>Renforts genoux, épaules, col</li><li>Coutures triples aux points de tension</li><li>Ceinture grade incluse (blanc à noir)</li><li>Homologués IBJJF / CBJJ / UAEJJF</li></ul>',
      kickboxing: '<h3>Puissance et précision</h3><p>Gants et protections kickboxing pour l\'entraînement et la compétition. Mousse haute densité, ventilation paume, maintien poignet renforcé.</p><ul><li>Cuir synthétique premium résistant déchirure</li><li>Mousse IMF à absorption progressive</li><li>Ventilation paume mesh respirant</li><li>Poignet large velcro + élastique</li><li>Homologués WAKO / ISKA</li></ul>'
    };
    return descriptions[discipline] || descriptions.mma;
  }

  function getMockSpecs(discipline) {
    const baseSpecs = {
      'SKU': 'CA-' + discipline.toUpperCase() + '-' + Math.floor(Math.random() * 1000).toString().padStart(3, '0'),
      'BRAND': 'Marque premium',
      'ORIGIN': discipline === 'muaythai' ? 'Thaïlande' : (discipline === 'jiujitsu' ? 'Brésil / Pakistan' : 'Pakistan / Chine'),
      'WARRANTY': '1 an défaut fabrication'
    };

    const disciplineSpecs = {
      mma: { 'WEIGHT': '0.3 - 0.5 kg', 'MATERIALS': 'Cuir PU / Cuir vachette, Mousse EVA, Nylon', 'CARE': 'Essuyer chiffon humide, séchage air libre' },
      boxing: { 'WEIGHT': '0.4 - 0.7 kg (selon oz)', 'MATERIALS': 'Cuir vachette / Cleto Reyes, Horsehair / Mousse IMF, Nylon', 'CARE': 'Essuyer, aérer, baume cuir mensuel' },
      muaythai: { 'WEIGHT': '0.4 - 0.6 kg', 'MATERIALS': 'Cuir buffle / vachette, Mousse IMF Tech, Nylon', 'CARE': 'Essuyer, aérer, huile cuir occasionnelle' },
      jiujitsu: { 'WEIGHT': '0.5 - 1.5 kg (selon taille)', 'MATERIALS': 'Coton perlé 350-450gsm / Ripstop, Renforts genoux', 'CARE': 'Lavage 30°C, séchage air, pas sèche-linge' },
      kickboxing: { 'WEIGHT': '0.4 - 0.6 kg', 'MATERIALS': 'Cuir PU premium, Mousse haute densité, Mesh respirant', 'CARE': 'Essuyer chiffon humide, séchage air libre' }
    };

    return { ...baseSpecs, ...disciplineSpecs[discipline] };
  }

  function generateMockReviews(count, avgRating) {
    const reviews = [];
    const names = ['Ahmed', 'Youssef', 'Karim', 'Omar', 'Mehdi', 'Samir', 'Hicham', 'Rachid', 'Amine', 'Adil', 'Fatima', 'Aicha', 'Khadija', 'Sanae', 'Meriem'];
    const titles = [
      'Excellent produit', 'Très satisfait', 'Qualité au rendez-vous', 'Parfait pour l\'entraînement',
      'Livraison rapide', 'Rapport qualité/prix', 'Conforme à la description', 'Je recommande',
      'Solide et confortable', 'Meilleur achat', 'Top pour la compète', 'Très bon maintien'
    ];
    const contents = [
      'Utilisé depuis 3 mois, toujours en parfait état. La qualité du cuir est exceptionnelle.',
      'Livraison en 48h à Casablanca. Produit bien emballé, taille parfaite.',
      'Testé en sparring intensif, protection au top. Aucun bleu aux mains.',
      'Mon coach me l\'a recommandé, je comprends pourquoi. Confort incroyable.',
      'Deuxième commande chez Combat Arena, jamais déçu. Service client réactif.',
      'Taille un peu grand, j\'ai pris une taille en dessous. Sinon parfait.',
      'Utilisé pour 5 combats amateurs, tient la route. Bon investissement.',
      'Le cuir se patine bien avec le temps. De plus en plus confortable.',
      'Paiement à la livraison très pratique. Produit authentique garanti.',
      'Rapport qualité/prix imbattable au Maroc. Je recommande les yeux fermés.'
    ];

    for (let i = 0; i < Math.min(count, 20); i++) {
      const rating = Math.max(3, Math.min(5, avgRating + (Math.random() - 0.5) * 1.5));
      const date = new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000);
      reviews.push({
        id: i + 1,
        author: names[Math.floor(Math.random() * names.length)],
        rating: Math.round(rating * 10) / 10,
        title: titles[Math.floor(Math.random() * titles.length)],
        content: contents[Math.floor(Math.random() * contents.length)],
        date: date.toISOString().split('T')[0],
        verified: Math.random() > 0.3,
        helpful: Math.floor(Math.random() * 20)
      });
    }

    // Sort by date desc
    reviews.sort((a, b) => new Date(b.date) - new Date(a.date));
    return reviews;
  }

  /* ========================================
     INITIALIZATION
     ======================================== */
  function initProductPage() {
    if (!state.product) return;

    renderBreadcrumb();
    renderGallery();
    renderProductInfo();
    renderVariants();
    renderTabs();
    renderReviews();
    loadRelatedProducts();
    loadRecentlyViewed();
    setupEventListeners();
    updateRecentlyViewed();
    addStructuredData();

    // Remove skeleton loading
    document.body.classList.remove('product-skeleton');
  }

  /* ========================================
     BREADCRUMB
     ======================================== */
  function renderBreadcrumb() {
    const disciplineLabels = {
      mma: { ar: 'MMA / Grappling', fr: 'MMA / Grappling' },
      boxing: { ar: 'Boxe Anglaise', fr: 'Boxe Anglaise' },
      muaythai: { ar: 'Muay Thai', fr: 'Muay Thai' },
      jiujitsu: { ar: 'Jiu-Jitsu Brésilien', fr: 'Jiu-Jitsu Brésilien' },
      kickboxing: { ar: 'Kickboxing', fr: 'Kickboxing' }
    };

    const cat = disciplineLabels[state.product.discipline] || disciplineLabels.mma;
    if (elements.breadcrumbCategory) {
      elements.breadcrumbCategory.textContent = getLang() === 'ar' ? cat.ar : cat.fr;
      elements.breadcrumbCategory.href = `products.html?cat=${state.product.discipline}`;
    }
    if (elements.breadcrumbProduct) {
      elements.breadcrumbProduct.textContent = getLang() === 'ar' ? state.product.name : state.product.nameFr;
    }
  }

  /* ========================================
     IMAGE GALLERY
     ======================================== */
  function renderGallery() {
    const images = state.product.images || [state.product.image].filter(Boolean);
    state.currentImageIndex = 0;

    // Main image
    if (elements.mainImage) {
      elements.mainImage.src = images[0];
      elements.mainImage.alt = getLang() === 'ar' ? state.product.name : state.product.nameFr;
    }

    // Thumbnails
    if (elements.galleryThumbs) {
      elements.galleryThumbs.innerHTML = images.map((img, index) => `
        <button class="thumb-item ${index === 0 ? 'active' : ''}" data-index="${index}" aria-label="Image ${index + 1}">
          <img src="${img}" alt="${getLang() === 'ar' ? state.product.name : state.product.nameFr} - Vue ${index + 1}" loading="lazy">
        </button>
      `).join('');

      // Thumbnail click handlers
      $$('.thumb-item', elements.galleryThumbs).forEach(btn => {
        btn.addEventListener('click', () => switchImage(parseInt(btn.dataset.index, 10)));
      });
    }

    // Badges
    if (elements.galleryBadges && state.product.badge) {
      const badgeTexts = {
        sale: getLang() === 'ar' ? 'PROMO' : 'PROMO',
        new: getLang() === 'ar' ? 'NOUVEAU' : 'NOUVEAU',
        bestseller: getLang() === 'ar' ? 'BEST-SELLER' : 'BEST-SELLER'
      };
      elements.galleryBadges.innerHTML = `
        <span class="product-badge badge-${state.product.badge}">${badgeTexts[state.product.badge] || state.product.badge.toUpperCase()}</span>
      `;
    }

    // Setup zoom
    setupImageZoom();
  }

  function switchImage(index) {
    const images = state.product.images || [state.product.image].filter(Boolean);
    if (index < 0 || index >= images.length) return;

    state.currentImageIndex = index;

    if (elements.mainImage) {
      elements.mainImage.style.opacity = '0';
      setTimeout(() => {
        elements.mainImage.src = images[index];
        elements.mainImage.alt = `${getLang() === 'ar' ? state.product.name : state.product.nameFr} - Vue ${index + 1}`;
        elements.mainImage.style.opacity = '1';
      }, 150);
    }

    // Update thumbnails
    $$('.thumb-item', elements.galleryThumbs).forEach((btn, i) => {
      btn.classList.toggle('active', i === index);
    });

    // Update zoom modal if open
    if (elements.zoomModalGallery && !elements.imageZoomModal.hidden) {
      renderZoomModalGallery();
    }
  }

  function setupImageZoom() {
    if (!elements.mainImageWrapper || !elements.zoomLens || !elements.zoomedImage || !elements.zoomedImageImg) return;

    const images = state.product.images || [state.product.image].filter(Boolean);

    // Mouse move for zoom lens
    elements.mainImageWrapper.addEventListener('mousemove', (e) => {
      if (window.innerWidth <= 1024) return; // Disable on mobile/tablet

      const rect = elements.mainImageWrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const lensSize = 200;
      const xPos = Math.max(0, Math.min(x - lensSize / 2, rect.width - lensSize));
      const yPos = Math.max(0, Math.min(y - lensSize / 2, rect.height - lensSize));

      elements.zoomLens.style.left = xPos + 'px';
      elements.zoomLens.style.top = yPos + 'px';

      // Update zoomed image
      const zoomFactor = 3;
      elements.zoomedImageImg.style.transform = `translate(${-xPos * zoomFactor}px, ${-yPos * zoomFactor}px) scale(${zoomFactor})`;
      elements.zoomedImageImg.style.transformOrigin = 'top left';
    });

    elements.mainImageWrapper.addEventListener('mouseenter', () => {
      if (window.innerWidth > 1024) {
        elements.zoomedImage.hidden = false;
        elements.zoomedImageImg.src = images[state.currentImageIndex];
        elements.zoomedImageImg.style.width = 'auto';
        elements.zoomedImageImg.style.height = 'auto';
        elements.zoomedImageImg.style.maxWidth = 'none';
        elements.zoomedImageImg.style.maxHeight = 'none';
      }
    });

    elements.mainImageWrapper.addEventListener('mouseleave', () => {
      elements.zoomedImage.hidden = true;
    });

    // Click to open mobile zoom modal
    elements.mainImageWrapper.addEventListener('click', () => {
      if (window.innerWidth <= 1024) {
        openImageZoomModal();
      }
    });
  }

  function openImageZoomModal() {
    if (!elements.imageZoomModal || !elements.zoomModalGallery) return;

    renderZoomModalGallery();
    elements.imageZoomModal.hidden = false;
    elements.imageZoomModal.offsetHeight; // Force reflow
    elements.imageZoomModal.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Focus trap
    const focusable = elements.imageZoomModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    focusable[0]?.focus();
  }

  function closeImageZoomModal() {
    if (!elements.imageZoomModal) return;
    elements.imageZoomModal.classList.remove('open');
    setTimeout(() => {
      elements.imageZoomModal.hidden = true;
      document.body.style.overflow = '';
    }, 300);
  }

  function renderZoomModalGallery() {
    if (!elements.zoomModalGallery) return;

    const images = state.product.images || [state.product.image].filter(Boolean);

    elements.zoomModalGallery.innerHTML = `
      <div class="zoom-modal-main">
        <img src="${images[state.currentImageIndex]}" alt="${getLang() === 'ar' ? state.product.name : state.product.nameFr}">
      </div>
      <div class="zoom-modal-thumbs">
        ${images.map((img, index) => `
          <button class="thumb-item ${index === state.currentImageIndex ? 'active' : ''}" data-index="${index}">
            <img src="${img}" alt="Vue ${index + 1}">
          </button>
        `).join('')}
      </div>
    `;

    // Thumbnail clicks in modal
    $$('.thumb-item', elements.zoomModalGallery).forEach(btn => {
      btn.addEventListener('click', () => {
        state.currentImageIndex = parseInt(btn.dataset.index, 10);
        renderZoomModalGallery();
      });
    });

    // Swipe support for mobile
    let touchStartX = 0;
    const mainImg = elements.zoomModalGallery.querySelector('.zoom-modal-main img');

    mainImg?.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    mainImg?.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        const images = state.product.images || [state.product.image].filter(Boolean);
        if (diff > 0 && state.currentImageIndex < images.length - 1) {
          state.currentImageIndex++;
        } else if (diff < 0 && state.currentImageIndex > 0) {
          state.currentImageIndex--;
        }
        renderZoomModalGallery();
      }
    });
  }

  /* ========================================
     PRODUCT INFO
     ======================================== */
  function renderProductInfo() {
    const p = state.product;
    const lang = getLang();

    // Discipline
    if (elements.productDiscipline) {
      const disciplineLabels = {
        mma: { ar: 'MMA / GRAPPLING', fr: 'MMA / GRAPPLING' },
        boxing: { ar: 'BOXE ANGLAISE', fr: 'BOXE ANGLAISE' },
        muaythai: { ar: 'MUAY THAI', fr: 'MUAY THAI' },
        jiujitsu: { ar: 'JIU-JITSU BRÉSILIEN', fr: 'JIU-JITSU BRÉSILIEN' },
        kickboxing: { ar: 'KICKBOXING', fr: 'KICKBOXING' }
      };
      const label = disciplineLabels[p.discipline] || disciplineLabels.mma;
      elements.productDiscipline.textContent = lang === 'ar' ? label.ar : label.fr;
    }

    // Title
    if (elements.productTitle) {
      elements.productTitle.textContent = lang === 'ar' ? p.name : p.nameFr;
    }

    // Rating
    renderRating(p.rating, p.reviews);

    // Price
    renderPrice(p.price, p.originalPrice);

    // Short description
    if (elements.productShortDesc) {
      elements.productShortDesc.textContent = p.shortDescription || (lang === 'ar' ? 'Équipement professionnel pour combattants exigeants.' : 'Équipement professionnel pour combattants exigeants.');
    }
  }

  function renderRating(rating, reviewCount) {
    if (!elements.ratingStars || !elements.ratingValue || !elements.ratingCount) return;

    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    let starsHtml = '';
    for (let i = 0; i < fullStars; i++) {
      starsHtml += '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
    if (hasHalfStar) {
      starsHtml += '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
    for (let i = 0; i < emptyStars; i++) {
      starsHtml += '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }

    elements.ratingStars.innerHTML = starsHtml;
    elements.ratingValue.textContent = rating.toFixed(1);
    elements.ratingCount.textContent = `(${reviewCount} ${getTranslation('REVIEWS')})`;
  }

  function renderPrice(current, original) {
    if (!elements.priceCurrent) return;

    elements.priceCurrent.textContent = formatCurrency(current);

    if (original && original > current) {
      elements.priceOriginal.textContent = formatCurrency(original);
      elements.priceOriginal.hidden = false;

      const savings = original - current;
      elements.savingsAmount.textContent = formatCurrency(savings);
      elements.priceSavings.hidden = false;
    } else {
      elements.priceOriginal.hidden = true;
      elements.priceSavings.hidden = true;
    }
  }

  /* ========================================
     VARIANTS
     ======================================== */
  function renderVariants() {
    const p = state.product;

    // Size variants
    if (p.sizes && p.sizes.length > 0 && elements.sizeVariantGroup && elements.sizeOptions) {
      elements.sizeVariantGroup.hidden = false;
      elements.sizeOptions.innerHTML = p.sizes.map(size => {
        const stock = p.stock?.[size] || 0;
        const disabled = stock <= 0;
        return `
          <div class="variant-option ${disabled ? 'disabled' : ''}" data-variant-type="size" data-value="${size}">
            <input type="radio" name="size" id="size-${size}" value="${size}" ${disabled ? 'disabled' : ''} ${state.selectedVariants.size === size ? 'checked' : ''}>
            <label for="size-${size}">${size}</label>
            ${disabled ? '<span class="variant-stock">Rupture</span>' : ''}
          </div>
        `;
      }).join('');

      // Size click handlers
      $$('.variant-option[data-variant-type="size"]', elements.sizeOptions).forEach(opt => {
        opt.addEventListener('click', () => selectVariant('size', opt.dataset.value));
      });
    } else if (elements.sizeVariantGroup) {
      elements.sizeVariantGroup.hidden = true;
    }

    // Color variants
    if (p.colors && p.colors.length > 0 && elements.colorVariantGroup && elements.colorOptions) {
      elements.colorVariantGroup.hidden = false;
      elements.colorOptions.innerHTML = p.colors.map(color => {
        const stock = p.stock?.[color] || 0;
        const disabled = stock <= 0;
        const colorMap = {
          'Noir': '#000000',
          'Noir/Or': '#1a1a1a',
          'Noir/Blanc': '#1a1a1a',
          'Rouge': '#e83e3e',
          'Bleu': '#1a1f71',
          'Blanc': '#ffffff',
          'Transparent': 'transparent',
          'Bleu/Blanc': '#1a1f71',
          'Rouge/Noir': '#e83e3e',
          'Noir/Rouge': '#1a1a1a'
        };
        const bgColor = colorMap[color] || '#333';

        return `
          <div class="variant-option variant-option-color ${disabled ? 'disabled' : ''}" data-variant-type="color" data-value="${color}">
            <input type="radio" name="color" id="color-${color.replace(/\s+/g, '-').replace('/', '-')}" value="${color}" ${disabled ? 'disabled' : ''} ${state.selectedVariants.color === color ? 'checked' : ''}>
            <label for="color-${color.replace(/\s+/g, '-').replace('/', '-')}" style="background: ${bgColor}; ${bgColor === '#ffffff' ? 'border: 2px solid var(--ufc-gray-border);' : ''}" title="${color}"></label>
            ${disabled ? '<span class="variant-stock">Rupture</span>' : ''}
          </div>
        `;
      }).join('');

      $$('.variant-option[data-variant-type="color"]', elements.colorOptions).forEach(opt => {
        opt.addEventListener('click', () => selectVariant('color', opt.dataset.value));
      });
    } else if (elements.colorVariantGroup) {
      elements.colorVariantGroup.hidden = true;
    }

    // Weight variants (for gloves)
    if (p.weights && p.weights.length > 0 && elements.weightVariantGroup && elements.weightOptions) {
      elements.weightVariantGroup.hidden = false;
      elements.weightOptions.innerHTML = p.weights.map(weight => {
        const stock = p.stock?.[weight] || 0;
        const disabled = stock <= 0;
        return `
          <div class="variant-option ${disabled ? 'disabled' : ''}" data-variant-type="weight" data-value="${weight}">
            <input type="radio" name="weight" id="weight-${weight}" value="${weight}" ${disabled ? 'disabled' : ''} ${state.selectedVariants.weight === weight ? 'checked' : ''}>
            <label for="weight-${weight}">${weight}</label>
            ${disabled ? '<span class="variant-stock">Rupture</span>' : ''}
          </div>
        `;
      }).join('');

      $$('.variant-option[data-variant-type="weight"]', elements.weightOptions).forEach(opt => {
        opt.addEventListener('click', () => selectVariant('weight', opt.dataset.value));
      });
    } else if (elements.weightVariantGroup) {
      elements.weightVariantGroup.hidden = true;
    }

    // Auto-select first available variant for each type
    ['size', 'color', 'weight'].forEach(type => {
      if (!state.selectedVariants[type]) {
        const firstAvailable = $$(`.variant-option[data-variant-type="${type}"]:not(.disabled)`, document);
        if (firstAvailable.length > 0) {
          selectVariant(type, firstAvailable[0].dataset.value);
        }
      }
    });

    updateStockStatus();
    updateAddToCartState();
  }

  function selectVariant(type, value) {
    const p = state.product;
    const stock = p.stock?.[value] || 0;

    if (stock <= 0) return;

    state.selectedVariants[type] = value;

    // Update UI
    $$(`.variant-option[data-variant-type="${type}"]`).forEach(opt => {
      opt.classList.toggle('selected', opt.dataset.value === value);
      const input = opt.querySelector('input');
      if (input) input.checked = opt.dataset.value === value;
    });

    // If color changed, might need to update images
    if (type === 'color' && p.imagesByColor) {
      // Could implement color-specific images here
    }

    updateStockStatus();
    updateAddToCartState();
    updatePriceForVariants();
  }

  function updateStockStatus() {
    if (!elements.stockStatus) return;

    // Check stock for selected combination
    let stock = 999;
    const p = state.product;

    if (state.selectedVariants.size && p.stock) {
      stock = Math.min(stock, p.stock[state.selectedVariants.size] || 0);
    }
    if (state.selectedVariants.color && p.stock) {
      stock = Math.min(stock, p.stock[state.selectedVariants.color] || 0);
    }
    if (state.selectedVariants.weight && p.stock) {
      stock = Math.min(stock, p.stock[state.selectedVariants.weight] || 0);
    }

    // If no variants selected, check general stock
    if (stock === 999) {
      const allStock = Object.values(p.stock || {}).filter(v => typeof v === 'number');
      stock = allStock.length > 0 ? Math.max(...allStock) : 0;
    }

    elements.stockStatus.className = 'stock-status';
    if (stock > 10) {
      elements.stockStatus.classList.add('instock');
      elements.stockStatus.textContent = getTranslation('IN_STOCK') + ` (${stock} dispo)`;
    } else if (stock > 0) {
      elements.stockStatus.classList.add('lowstock');
      elements.stockStatus.textContent = getTranslation('LOW_STOCK') + ` (${stock} restants)`;
    } else {
      elements.stockStatus.classList.add('outofstock');
      elements.stockStatus.textContent = getTranslation('OUT_OF_STOCK');
    }
  }

  function updatePriceForVariants() {
    // In a real implementation, price could vary by variant
    // For now, keep base price
    renderPrice(state.product.price, state.product.originalPrice);
  }

  function updateAddToCartState() {
    const hasRequiredVariants = !(
      (state.product.sizes && state.product.sizes.length > 0 && !state.selectedVariants.size) ||
      (state.product.colors && state.product.colors.length > 0 && !state.selectedVariants.color) ||
      (state.product.weights && state.product.weights.length > 0 && !state.selectedVariants.weight)
    );

    const inStock = checkCurrentStock() > 0;

    if (elements.addToCartBtn) {
      elements.addToCartBtn.disabled = !hasRequiredVariants || !inStock;
      elements.addToCartBtn.querySelector('span').textContent = !inStock ? getTranslation('OUT_OF_STOCK') : getTranslation('ADD_TO_CART');
    }
  }

  function checkCurrentStock() {
    let stock = 999;
    const p = state.product;

    if (state.selectedVariants.size && p.stock) stock = Math.min(stock, p.stock[state.selectedVariants.size] || 0);
    if (state.selectedVariants.color && p.stock) stock = Math.min(stock, p.stock[state.selectedVariants.color] || 0);
    if (state.selectedVariants.weight && p.stock) stock = Math.min(stock, p.stock[state.selectedVariants.weight] || 0);

    if (stock === 999) {
      const allStock = Object.values(p.stock || {}).filter(v => typeof v === 'number');
      stock = allStock.length > 0 ? Math.max(...allStock) : 0;
    }

    return stock;
  }

  /* ========================================
     QUANTITY SELECTOR
     ======================================== */
  function setupQuantitySelector() {
    if (!elements.quantityInput) return;

    elements.qtyMinus?.addEventListener('click', () => {
      const current = parseInt(elements.quantityInput.value) || 1;
      const max = checkCurrentStock();
      if (current > 1) {
        elements.quantityInput.value = current - 1;
        state.quantity = current - 1;
      }
    });

    elements.qtyPlus?.addEventListener('click', () => {
      const current = parseInt(elements.quantityInput.value) || 1;
      const max = checkCurrentStock();
      if (current < Math.max(1, max)) {
        elements.quantityInput.value = current + 1;
        state.quantity = current + 1;
      }
    });

    elements.quantityInput.addEventListener('change', () => {
      let value = parseInt(elements.quantityInput.value) || 1;
      const max = checkCurrentStock();
      value = Math.max(1, Math.min(value, Math.max(1, max)));
      elements.quantityInput.value = value;
      state.quantity = value;
    });
  }

  /* ========================================
     ADD TO CART / WISHLIST
     ======================================== */
  function setupActionButtons() {
    // Add to cart
    elements.addToCartBtn?.addEventListener('click', addToCart);

    // Wishlist
    elements.wishlistBtn?.addEventListener('click', toggleWishlist);

    // Update wishlist button state
    updateWishlistButton();
  }

  function addToCart() {
    if (!state.product) return;

    const hasRequiredVariants = !(
      (state.product.sizes && state.product.sizes.length > 0 && !state.selectedVariants.size) ||
      (state.product.colors && state.product.colors.length > 0 && !state.selectedVariants.color) ||
      (state.product.weights && state.product.weights.length > 0 && !state.selectedVariants.weight)
    );

    if (!hasRequiredVariants) {
      window.CombatArena?.showToast?.('Veuillez sélectionner toutes les options requises', 'warning');
      // Highlight unselected variant groups
      ['size', 'color', 'weight'].forEach(type => {
        if (state.product[type + 's'] && state.product[type + 's'].length > 0 && !state.selectedVariants[type]) {
          const group = document.getElementById(`${type}VariantGroup`);
          if (group) group.style.borderColor = 'var(--ufc-red)';
          setTimeout(() => { if (group) group.style.borderColor = ''; }, 2000);
        }
      });
      return;
    }

    if (checkCurrentStock() <= 0) {
      window.CombatArena?.showToast?.(getTranslation('OUT_OF_STOCK'), 'error');
      return;
    }

    // Build cart item
    const cartItem = {
      id: state.product.id,
      name: getLang() === 'ar' ? state.product.name : state.product.nameFr,
      price: state.product.price,
      originalPrice: state.product.originalPrice,
      image: state.product.images?.[0] || state.product.image,
      discipline: state.product.discipline,
      brand: state.product.brand,
      quantity: state.quantity,
      variants: { ...state.selectedVariants },
      addedAt: new Date().toISOString()
    };

    // Add to cart via global API
    if (window.CombatArena?.addToCart) {
      // Custom add to cart with full item data
      addToCartStorage(cartItem);
    } else {
      // Fallback
      addToCartStorage(cartItem);
    }

    window.CombatArena?.showToast?.(`${state.quantity} x ${cartItem.name} ${getTranslation('ADDED_TO_CART')}`, 'success');

    // Button feedback
    const btn = elements.addToCartBtn;
    const originalText = btn.querySelector('span').textContent;
    btn.querySelector('span').textContent = '✓ AJOUTÉ';
    btn.style.background = 'var(--ufc-green)';
    setTimeout(() => {
      btn.querySelector('span').textContent = originalText;
      btn.style.background = '';
    }, 1500);
  }

  function addToCartStorage(item) {
    let cart = JSON.parse(localStorage.getItem('combatArenaCart') || '[]');

    // Check if same product + variants exists
    const existingIndex = cart.findIndex(i =>
      i.id === item.id &&
      JSON.stringify(i.variants) === JSON.stringify(item.variants)
    );

    if (existingIndex >= 0) {
      cart[existingIndex].quantity += item.quantity;
    } else {
      cart.push(item);
    }

    localStorage.setItem('combatArenaCart', JSON.stringify(cart));

    // Update cart count
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    window.CombatArena?.setCartCount?.(totalCount);
  }

  function toggleWishlist() {
    if (!state.product) return;

    let wishlist = JSON.parse(localStorage.getItem('combatArenaWishlist') || '[]');
    const productId = state.product.id;
    const index = wishlist.findIndex(item => item.id === productId);

    if (index >= 0) {
      wishlist.splice(index, 1);
      window.CombatArena?.showToast?.(getTranslation('REMOVED_FROM_WISHLIST'), 'success');
    } else {
      wishlist.push({
        id: state.product.id,
        name: state.product.name,
        nameFr: state.product.nameFr,
        discipline: state.product.discipline,
        brand: state.product.brand,
        price: state.product.price,
        originalPrice: state.product.originalPrice,
        badge: state.product.badge,
        image: state.product.images?.[0] || state.product.image,
        addedAt: new Date().toISOString()
      });
      window.CombatArena?.showToast?.(getTranslation('ADDED_TO_WISHLIST'), 'success');
    }

    localStorage.setItem('combatArenaWishlist', JSON.stringify(wishlist));
    updateWishlistButton();
  }

  function updateWishlistButton() {
    if (!elements.wishlistBtn || !state.product) return;

    const wishlist = JSON.parse(localStorage.getItem('combatArenaWishlist') || '[]');
    const isInWishlist = wishlist.some(item => item.id === state.product.id);

    elements.wishlistBtn.classList.toggle('active', isInWishlist);
    elements.wishlistBtn.setAttribute('aria-pressed', isInWishlist);
    elements.wishlistBtn.querySelector('span').textContent = isInWishlist ? 'DANS FAVORIS' : getTranslation('ADD_TO_WISHLIST');

    const svg = elements.wishlistBtn.querySelector('svg');
    if (svg) {
      svg.setAttribute('fill', isInWishlist ? 'currentColor' : 'none');
    }
  }

  /* ========================================
     TABS
     ======================================== */
  function renderTabs() {
    // Tab buttons
    elements.tabBtns?.forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Initial tab
    switchTab('description');
  }

  function switchTab(tabId) {
    state.currentTab = tabId;

    // Update buttons
    elements.tabBtns?.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
      btn.setAttribute('aria-selected', btn.dataset.tab === tabId);
    });

    // Update panels
    elements.tabPanels?.forEach(panel => {
      panel.classList.toggle('active', panel.id === `tab-${tabId}`);
      panel.hidden = panel.id !== `tab-${tabId}`;
    });

    // Load tab content if needed
    if (tabId === 'reviews' && state.reviews.length === 0) {
      loadReviews();
    }
    if (tabId === 'specifications' && !elements.specsTable?.children.length) {
      renderSpecifications();
    }
    if (tabId === 'description' && !elements.productDescription?.innerHTML) {
      renderDescription();
    }
  }

  function renderDescription() {
    if (!elements.productDescription || !state.product) return;
    elements.productDescription.innerHTML = state.product.description || '<p>Description non disponible.</p>';
  }

  function renderSpecifications() {
    if (!elements.specsTable || !state.product) return;

    const specs = state.product.specifications || getMockSpecs(state.product.discipline);
    const lang = getLang();

    const specLabels = {
      'SKU': getTranslation('SKU'),
      'BRAND': getTranslation('BRAND'),
      'WEIGHT': getTranslation('WEIGHT'),
      'MATERIALS': getTranslation('MATERIALS'),
      'CARE': getTranslation('CARE'),
      'ORIGIN': getTranslation('ORIGIN'),
      'WARRANTY': getTranslation('WARRANTY')
    };

    elements.specsTable.innerHTML = Object.entries(specs).map(([key, value]) => `
      <tr>
        <th>${specLabels[key] || key}</th>
        <td>${value}</td>
      </tr>
    `).join('');
  }

  /* ========================================
     REVIEWS
     ======================================== */
  function loadReviews() {
    if (!state.product) return;

    state.reviews = state.product.reviews || generateMockReviews(state.product.reviews || 0, state.product.rating || 4.5);
    renderReviews();
  }

  function renderReviews() {
    if (!elements.reviewsTabCount || !elements.summaryScore || !elements.summaryStars || !elements.summaryBars || !elements.reviewsList) return;

    const reviews = state.reviews;
    const avgRating = reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : state.product?.rating || 0;

    const reviewCount = reviews.length;

    // Update tab count
    elements.reviewsTabCount.textContent = reviewCount;

    // Summary score
    elements.summaryScore.textContent = avgRating.toFixed(1);

    // Summary stars
    renderSummaryStars(avgRating);

    // Rating bars
    renderRatingBars(reviews);

    // Reviews list (paginated)
    renderReviewsList(reviews);
    renderReviewsPagination(reviews);
  }

  function renderSummaryStars(rating) {
    if (!elements.summaryStars) return;

    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    let html = '';
    for (let i = 0; i < fullStars; i++) {
      html += '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
    if (hasHalfStar) {
      html += '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
    for (let i = 0; i < emptyStars; i++) {
      html += '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
    elements.summaryStars.innerHTML = html;
  }

  function renderRatingBars(reviews) {
    if (!elements.summaryBars) return;

    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(r => {
      const star = Math.round(r.rating);
      if (counts[star] !== undefined) counts[star]++;
    });

    const total = reviews.length || 1;

    elements.summaryBars.innerHTML = [5, 4, 3, 2, 1].map(star => {
      const count = counts[star];
      const percentage = (count / total) * 100;
      return `
        <div class="summary-bar">
          <span class="summary-bar-label">${star}</span>
          <div class="summary-bar-track">
            <div class="summary-bar-fill" style="width: ${percentage}%"></div>
          </div>
          <span class="summary-bar-count">${count}</span>
        </div>
      `;
    }).join('');
  }

  function renderReviewsList(reviews) {
    if (!elements.reviewsList) return;

    const start = (state.reviewsPage - 1) * state.reviewsPerPage;
    const end = start + state.reviewsPerPage;
    const pageReviews = reviews.slice(start, end);

    if (pageReviews.length === 0) {
      elements.reviewsList.innerHTML = `
        <div class="no-reviews">
          <p>${getTranslation('NO_REVIEWS')}</p>
          <p>${getTranslation('BE_FIRST_REVIEW')}</p>
          <button class="btn btn-primary" id="firstReviewBtn">${getTranslation('WRITE_REVIEW')}</button>
        </div>
      `;
      $('#firstReviewBtn', elements.reviewsList)?.addEventListener('click', () => {
        elements.writeReviewSection?.scrollIntoView({ behavior: 'smooth' });
        elements.writeReviewSection?.hidden = false;
      });
      return;
    }

    elements.reviewsList.innerHTML = pageReviews.map(review => `
      <article class="review-item" data-review-id="${review.id}">
        <div class="review-header">
          <div class="review-author">
            <div class="review-avatar">${review.author.charAt(0).toUpperCase()}</div>
            <div class="review-author-info">
              <span class="review-name">${review.author}</span>
              <div class="review-meta">
                <span class="review-date">${formatDate(review.date)}</span>
                ${review.verified ? '<span class="review-verified"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Achat vérifié</span>' : ''}
              </div>
            </div>
          </div>
          <div class="review-rating">
            ${renderReviewStars(review.rating)}
          </div>
        </div>
        <h4 class="review-title">${review.title}</h4>
        <p class="review-content">${review.content}</p>
        <div class="review-helpful">
          <button class="helpful-btn" data-review-id="${review.id}" data-action="helpful">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
            <span>${review.helpful || 0}</span>
          </button>
          <button class="helpful-btn" data-review-id="${review.id}" data-action="not-helpful">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M10 15v4a3 3 0 0 1-3 3l4-9v-11H7.28a2 2 0 0 1-2 1.7l-1.38 9a2 2 0 0 1-2 2.3zM17 2h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3"/></svg>
            <span>0</span>
          </button>
        </div>
      </article>
    `).join('');

    // Helpful button handlers
    $$('.helpful-btn', elements.reviewsList).forEach(btn => {
      btn.addEventListener('click', () => {
        const reviewId = parseInt(btn.dataset.reviewId, 10);
        const action = btn.dataset.action;
        handleReviewHelpful(reviewId, action);
      });
    });
  }

  function renderReviewStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    let html = '';
    for (let i = 0; i < fullStars; i++) {
      html += '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
    if (hasHalfStar) {
      html += '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
    for (let i = 0; i < emptyStars; i++) {
      html += '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
    return html;
  }

  function handleReviewHelpful(reviewId, action) {
    const review = state.reviews.find(r => r.id === reviewId);
    if (!review) return;

    // In a real app, this would be an API call
    if (action === 'helpful') {
      review.helpful = (review.helpful || 0) + 1;
      window.CombatArena?.showToast?.('Merci pour votre retour', 'success');
    }
    renderReviewsList(state.reviews);
  }

  function renderReviewsPagination(reviews) {
    if (!elements.reviewsPagination) return;

    const totalPages = Math.ceil(reviews.length / state.reviewsPerPage);
    if (totalPages <= 1) {
      elements.reviewsPagination.innerHTML = '';
      return;
    }

    let html = '';
    if (state.reviewsPage > 1) {
      html += `<button class="pagination-btn" data-page="${state.reviewsPage - 1}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 18l-6-6 6-6"/></svg></button>`;
    }

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= state.reviewsPage - 1 && i <= state.reviewsPage + 1)) {
        html += `<button class="pagination-page ${i === state.reviewsPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
      } else if (i === state.reviewsPage - 2 || i === state.reviewsPage + 2) {
        html += `<span class="pagination-ellipsis">...</span>`;
      }
    }

    if (state.reviewsPage < totalPages) {
      html += `<button class="pagination-btn" data-page="${state.reviewsPage + 1}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 18l6-6-6-6"/></svg></button>`;
    }

    elements.reviewsPagination.innerHTML = html;

    $$('.pagination-page, .pagination-btn', elements.reviewsPagination).forEach(btn => {
      btn.addEventListener('click', () => {
        state.reviewsPage = parseInt(btn.dataset.page, 10);
        renderReviewsList(state.reviews);
        renderReviewsPagination(state.reviews);
      });
    });
  }

  function formatDate(dateStr) {
    const date = new Date(dateStr);
    const lang = getLang();
    return date.toLocaleDateString(lang === 'ar' ? 'ar-MA' : 'fr-MA', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  }

  /* ========================================
     WRITE REVIEW FORM
     ======================================== */
  function setupReviewForm() {
    if (!elements.writeReviewBtn || !elements.writeReviewSection || !elements.reviewForm) return;

    // Open form
    elements.writeReviewBtn.addEventListener('click', () => {
      elements.writeReviewSection.hidden = false;
      elements.writeReviewSection.scrollIntoView({ behavior: 'smooth' });
      elements.reviewRating?.focus();
    });

    // Cancel
    elements.cancelReviewBtn?.addEventListener('click', () => {
      elements.writeReviewSection.hidden = true;
      elements.reviewForm.reset();
      resetStarRating();
    });

    // Star rating
    $$('.star-btn', elements.starRatingInput).forEach(btn => {
      btn.addEventListener('click', () => {
        const rating = parseInt(btn.dataset.rating, 10);
        setStarRating(rating);
        elements.reviewRating.value = rating;
      });
    });

    // Form submit
    elements.reviewForm.addEventListener('submit', submitReview);
  }

  function setStarRating(rating) {
    $$('.star-btn', elements.starRatingInput).forEach(btn => {
      const btnRating = parseInt(btn.dataset.rating, 10);
      btn.classList.toggle('active', btnRating <= rating);
    });
  }

  function resetStarRating() {
    $$('.star-btn', elements.starRatingInput).forEach(btn => {
      btn.classList.remove('active');
    });
    elements.reviewRating.value = '';
  }

  function submitReview(e) {
    e.preventDefault();

    const rating = parseInt(elements.reviewRating.value, 10);
    if (!rating || rating < 1 || rating > 5) {
      window.CombatArena?.showToast?.('Veuillez sélectionner une note', 'warning');
      return;
    }

    const formData = new FormData(elements.reviewForm);
    const review = {
      id: Date.now(),
      author: formData.get('name'),
      rating: rating,
      title: formData.get('title'),
      content: formData.get('content'),
      date: new Date().toISOString().split('T')[0],
      verified: formData.get('verified') === 'on',
      helpful: 0
    };

    // Add to reviews
    state.reviews.unshift(review);
    state.product.reviews = state.reviews;
    state.product.rating = state.reviews.reduce((sum, r) => sum + r.rating, 0) / state.reviews.length;

    // Re-render
    renderReviews();
    renderProductInfo(); // Update rating display

    // Reset form
    elements.reviewForm.reset();
    resetStarRating();
    elements.writeReviewSection.hidden = true;

    window.CombatArena?.showToast?.(getTranslation('REVIEW_SUBMITTED'), 'success');
  }

  /* ========================================
     RELATED PRODUCTS
     ======================================== */
  function loadRelatedProducts() {
    if (!state.product) return;

    // Fetch products from same discipline
    fetch('products.json')
      .then(res => res.json())
      .then(data => {
        const related = data.products
          .filter(p => p.discipline === state.product.discipline && p.id != state.product.id)
          .slice(0, 8);
        state.relatedProducts = related;
        renderRelatedProducts();
      })
      .catch(() => {
        // Generate mock related products
        state.relatedProducts = generateMockRelatedProducts(8);
        renderRelatedProducts();
      });
  }

  function generateMockRelatedProducts(count) {
    const disciplines = ['mma', 'boxing', 'muaythai', 'jiujitsu', 'kickboxing'];
    const products = [];

    for (let i = 0; i < count; i++) {
      const id = `related-${state.product.discipline}-${i}`;
      const basePrice = 300 + (i * 127) % 1500;
      const hasOriginal = i % 3 === 0;
      const images = [
        'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=400&fit=crop'
      ];

      products.push({
        id: id,
        name: `Produit ${state.product.discipline.toUpperCase()} ${i + 1}`,
        nameFr: `Produit ${state.product.discipline.toUpperCase()} ${i + 1}`,
        discipline: state.product.discipline,
        price: basePrice,
        originalPrice: hasOriginal ? basePrice + 200 : null,
        rating: 4.2 + (i * 0.17) % 0.8,
        reviews: 10 + (i * 23) % 200,
        badge: i % 4 === 0 ? 'sale' : (i % 4 === 1 ? 'new' : (i % 4 === 2 ? 'bestseller' : null)),
        image: images[i % images.length]
      });
    }
    return products;
  }

  function renderRelatedProducts() {
    if (!elements.relatedTrack) return;

    elements.relatedTrack.innerHTML = state.relatedProducts.map(product => `
      <article class="related-product-card" data-product-id="${product.id}">
        <div class="related-product-image">
          <img src="${product.image}" alt="${getLang() === 'ar' ? product.name : product.nameFr}" loading="lazy">
          ${product.badge ? `<span class="product-badge badge-${product.badge}">${getBadgeText(product.badge)}</span>` : ''}
        </div>
        <div class="related-product-info">
          <span class="related-product-discipline">${getDisciplineLabel(product.discipline)}</span>
          <h4 class="related-product-name">${getLang() === 'ar' ? product.name : product.nameFr}</h4>
          <div class="related-product-price">
            <span class="related-price-current">${formatCurrency(product.price)}</span>
            ${product.originalPrice ? `<span class="related-price-original">${formatCurrency(product.originalPrice)}</span>` : ''}
          </div>
        </div>
      </article>
    `).join('');

    // Click to navigate
    $$('.related-product-card', elements.relatedTrack).forEach(card => {
      card.addEventListener('click', () => {
        window.location.href = `product.html?id=${card.dataset.productId}`;
      });
      card.style.cursor = 'pointer';
    });

    // Setup carousel
    setupRelatedCarousel();
  }

  function getBadgeText(badge) {
    const texts = {
      sale: getLang() === 'ar' ? 'PROMO' : 'PROMO',
      new: getLang() === 'ar' ? 'NOUVEAU' : 'NOUVEAU',
      bestseller: getLang() === 'ar' ? 'BEST-SELLER' : 'BEST-SELLER'
    };
    return texts[badge] || badge.toUpperCase();
  }

  function getDisciplineLabel(discipline) {
    const labels = {
      mma: { ar: 'MMA / GRAPPLING', fr: 'MMA / GRAPPLING' },
      boxing: { ar: 'BOXE ANGLAISE', fr: 'BOXE ANGLAISE' },
      muaythai: { ar: 'MUAY THAI', fr: 'MUAY THAI' },
      jiujitsu: { ar: 'JIU-JITSU BRÉSILIEN', fr: 'JIU-JITSU BRÉSILIEN' },
      kickboxing: { ar: 'KICKBOXING', fr: 'KICKBOXING' }
    };
    const label = labels[discipline] || labels.mma;
    return getLang() === 'ar' ? label.ar : label.fr;
  }

  function setupRelatedCarousel() {
    const track = elements.relatedTrack;
    const cards = $$('.related-product-card', track);
    if (!cards.length) return;

    let currentIndex = 0;
    const cardWidth = 284; // 260px + 24px gap
    const visibleCount = getVisibleRelatedCount();
    const maxIndex = Math.max(0, cards.length - visibleCount);

    function getVisibleRelatedCount() {
      const containerWidth = track.parentElement.clientWidth;
      return Math.max(1, Math.floor(containerWidth / cardWidth));
    }

    function updateCarousel() {
      const translateX = -currentIndex * cardWidth;
      track.style.transform = `translateX(${translateX}px)`;

      if (elements.relatedPrev) elements.relatedPrev.disabled = currentIndex === 0;
      if (elements.relatedNext) elements.relatedNext.disabled = currentIndex >= maxIndex;
    }

    function next() {
      if (currentIndex < maxIndex) {
        currentIndex++;
      } else {
        currentIndex = 0;
      }
      updateCarousel();
    }

    function prev() {
      if (currentIndex > 0) {
        currentIndex--;
      } else {
        currentIndex = maxIndex;
      }
      updateCarousel();
    }

    elements.relatedNext?.addEventListener('click', next);
    elements.relatedPrev?.addEventListener('click', prev);

    // Touch swipe
    let touchStartX = 0;
    track.addEventListener('touchstart', e => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', e => {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) next();
        else prev();
      }
    });

    // Resize
    window.addEventListener('resize', debounce(() => {
      const newVisibleCount = getVisibleRelatedCount();
      const newMaxIndex = Math.max(0, cards.length - newVisibleCount);
      if (currentIndex > newMaxIndex) currentIndex = newMaxIndex;
      updateCarousel();
    }, 100));

    updateCarousel();
  }

  /* ========================================
     RECENTLY VIEWED
     ======================================== */
  function loadRecentlyViewed() {
    const stored = localStorage.getItem('combatArenaRecentlyViewed');
    if (stored) {
      try {
        state.recentlyViewed = JSON.parse(stored);
      } catch {
        state.recentlyViewed = [];
      }
    }
    renderRecentlyViewed();
  }

  function updateRecentlyViewed() {
    if (!state.product) return;

    const existingIndex = state.recentlyViewed.findIndex(p => p.id === state.product.id);
    const productData = {
      id: state.product.id,
      name: state.product.name,
      nameFr: state.product.nameFr,
      discipline: state.product.discipline,
      price: state.product.price,
      originalPrice: state.product.originalPrice,
      badge: state.product.badge,
      image: state.product.images?.[0] || state.product.image
    };

    if (existingIndex >= 0) {
      state.recentlyViewed.splice(existingIndex, 1);
    }

    state.recentlyViewed.unshift(productData);
    state.recentlyViewed = state.recentlyViewed.slice(0, 10);

    localStorage.setItem('combatArenaRecentlyViewed', JSON.stringify(state.recentlyViewed));
    renderRecentlyViewed();
  }

  function renderRecentlyViewed() {
    if (!elements.recentlyGrid || !elements.recentlyViewedSection) return;

    // Filter out current product
    const recent = state.recentlyViewed.filter(p => p.id !== state.product?.id);

    if (recent.length === 0) {
      elements.recentlyViewedSection.hidden = true;
      return;
    }

    elements.recentlyViewedSection.hidden = false;
    elements.recentlyGrid.innerHTML = recent.slice(0, 8).map(product => `
      <article class="recent-item" data-product-id="${product.id}">
        <div class="recent-item-image">
          <img src="${product.image}" alt="${getLang() === 'ar' ? product.name : product.nameFr}" loading="lazy">
        </div>
        <div class="recent-item-info">
          <h4 class="recent-item-name">${getLang() === 'ar' ? product.name : product.nameFr}</h4>
          <span class="recent-item-price">${formatCurrency(product.price)}</span>
        </div>
      </article>
    `).join('');

    $$('.recent-item', elements.recentlyGrid).forEach(item => {
      item.addEventListener('click', () => {
        window.location.href = `product.html?id=${item.dataset.productId}`;
      });
      item.style.cursor = 'pointer';
    });
  }

  /* ========================================
     SHARE BUTTONS
     ======================================== */
  function setupShareButtons() {
    const url = window.location.href;
    const title = getLang() === 'ar' ? state.product?.name : state.product?.nameFr;
    const text = `Découvrez ${title} sur Combat Arena Maroc`;

    elements.shareButtons?.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const platform = btn.dataset.platform;

        switch (platform) {
          case 'facebook':
            window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank', 'width=600,height=400');
            break;
          case 'twitter':
            window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank', 'width=600,height=400');
            break;
          case 'whatsapp':
            window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
            break;
          case 'copy':
            navigator.clipboard.writeText(url).then(() => {
              window.CombatArena?.showToast?.(getTranslation('LINK_COPIED'), 'success');
            }).catch(() => {
              window.CombatArena?.showToast?.('Échec de la copie', 'error');
            });
            break;
        }
      });
    });
  }

  /* ========================================
     EVENT LISTENERS
     ======================================== */
  function setupEventListeners() {
    setupQuantitySelector();
    setupActionButtons();
    setupReviewForm();
    setupShareButtons();

    // Close zoom modal
    elements.closeImageZoomModal?.addEventListener('click', closeImageZoomModal);
    elements.imageZoomModal?.addEventListener('click', (e) => {
      if (e.target === elements.imageZoomModal) closeImageZoomModal();
    });

    // Keyboard navigation for zoom modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && elements.imageZoomModal && !elements.imageZoomModal.hidden) {
        closeImageZoomModal();
      }
    });

    // Language change listener
    const originalSetLang = window.setLangAttribute;
    if (originalSetLang) {
      window.setLangAttribute = function(lang) {
        originalSetLang(lang);
        // Re-render language-dependent content
        renderBreadcrumb();
        renderGallery(); // Updates alt texts
        renderProductInfo(); // Updates discipline label
        renderVariants(); // Updates variant labels
        renderTabs(); // Updates tab labels
        renderReviews(); // Updates review text
        renderRelatedProducts(); // Updates discipline labels
        renderRecentlyViewed(); // Updates product names
      };
    }
  }

  /* ========================================
     STRUCTURED DATA (JSON-LD)
     ======================================== */
  function addStructuredData() {
    if (!state.product) return;

    const p = state.product;
    const lang = getLang();
    const name = lang === 'ar' ? p.name : p.nameFr;
    const image = p.images?.[0] || p.image;

    const structuredData = {
      '@context': 'https://schema.org/',
      '@type': 'Product',
      'name': name,
      'image': image,
      'description': (p.description || '').replace(/<[^>]*>/g, '').substring(0, 300),
      'sku': p.specifications?.['SKU'] || `CA-${p.discipline.toUpperCase()}-${p.id}`,
      'brand': {
        '@type': 'Brand',
        'name': p.brand
      },
      'offers': {
        '@type': 'Offer',
        'url': window.location.href,
        'priceCurrency': 'MAD',
        'price': p.price,
        'priceValidUntil': new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        'availability': checkCurrentStock() > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        'seller': {
          '@type': 'Organization',
          'name': 'Combat Arena Maroc'
        }
      },
      'aggregateRating': {
        '@type': 'AggregateRating',
        'ratingValue': p.rating,
        'reviewCount': p.reviews
      }
    };

    // Add original price if exists
    if (p.originalPrice && p.originalPrice > p.price) {
      structuredData.offers.priceSpecification = {
        '@type': 'PriceSpecification',
        'priceCurrency': 'MAD',
        'price': p.originalPrice
      };
    }

    // Remove existing structured data
    const existing = document.querySelector('script[type="application/ld+json"][data-product]');
    if (existing) existing.remove();

    // Add new
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.dataset.product = 'true';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);
  }

  /* ========================================
     INITIALIZATION
     ======================================== */
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    cacheElements();
    loadProductData();

    console.log('Combat Arena Product Page initialized');
  }

  init();

  // Expose for debugging
  window.CombatArenaProduct = {
    state,
    addToCart,
    toggleWishlist,
    switchTab,
    switchImage,
    openImageZoomModal,
    closeImageZoomModal
  };

})();