/* ========================================
   COMBAT ARENA MAROC - PRODUCTS PAGE FUNCTIONALITY
   Filters, Search, Sort, Pagination, Quick View, Wishlist
   ======================================== */

(function() {
  'use strict';

  /* ========================================
     STATE & CONFIGURATION
     ======================================== */
  const state = {
    // Product data (would come from API in production)
    allProducts: [],
    filteredProducts: [],
    displayedProducts: [],

    // Filters
    filters: {
      search: '',
      disciplines: [],
      priceMin: 0,
      priceMax: 5000,
      brands: [],
      availability: ['instock'],
      features: []
    },

    // UI State
    viewMode: 'grid', // 'grid' or 'list'
    sortBy: 'relevance',
    currentPage: 1,
    productsPerPage: 12,
    isLoading: false,
    filterStartTime: 0,

    // Mobile
    isSidebarOpen: false,
    activeCategory: null,

    // Quick view
    quickViewProductId: null,

    // Categories config
    categories: [
      { id: 'mma', name: 'MMA / Grappling', nameFr: 'MMA / Grappling', count: 0 },
      { id: 'boxing', name: 'Boxe Anglaise', nameFr: 'Boxe Anglaise', count: 0 },
      { id: 'muaythai', name: 'Muay Thai', nameFr: 'Muay Thai', count: 0 },
      { id: 'jiujitsu', name: 'Jiu-Jitsu Brésilien', nameFr: 'Jiu-Jitsu Brésilien', count: 0 },
      { id: 'kickboxing', name: 'Kickboxing', nameFr: 'Kickboxing', count: 0 }
    ],

    // Brands config
    brands: [
      { id: 'venum', name: 'Venum', count: 0 },
      { id: 'fairtex', name: 'Fairtex', count: 0 },
      { id: 'twins', name: 'Twins Special', count: 0 },
      { id: 'topking', name: 'Top King', count: 0 },
      { id: 'rdx', name: 'RDX Sports', count: 0 },
      { id: 'hayabusa', name: 'Hayabusa', count: 0 },
      { id: 'cleto', name: 'Cleto Reyes', count: 0 },
      { id: 'winning', name: 'Winning', count: 0 }
    ]
  };

  /* ========================================
     DOM ELEMENTS
     ======================================== */
  const elements = {};

  function cacheElements() {
    // Sidebar
    elements.productsSidebar = document.getElementById('productsSidebar');
    elements.sidebarToggle = document.getElementById('sidebarToggle');
    elements.mobileFilterToggle = document.getElementById('mobileFilterToggle');
    elements.mobileFilterBadge = document.getElementById('mobileFilterBadge');
    elements.filtersForm = document.getElementById('filtersForm');

    // Filter inputs
    elements.filterSearch = document.getElementById('filterSearch');
    elements.disciplineFilters = document.getElementById('disciplineFilters');
    elements.brandFilters = document.getElementById('brandFilters');
    elements.priceMin = document.getElementById('priceMin');
    elements.priceMax = document.getElementById('priceMax');
    elements.priceSliderMin = document.getElementById('priceSliderMin');
    elements.priceSliderMax = document.getElementById('priceSliderMax');
    elements.priceRangeDisplay = document.getElementById('priceRangeDisplay');

    // Availability counts
    elements.instockCount = document.getElementById('instockCount');
    elements.lowstockCount = document.getElementById('lowstockCount');
    elements.preorderCount = document.getElementById('preorderCount');

    // Clear filters
    elements.clearFiltersBtn = document.getElementById('clearFiltersBtn');

    // Results toolbar
    elements.resultsCount = document.getElementById('resultsCount');
    elements.resultsTime = document.getElementById('resultsTime');
    elements.filterTime = document.getElementById('filterTime');
    elements.viewBtns = document.querySelectorAll('.view-btn');
    elements.sortSelect = document.getElementById('sortSelect');

    // Active filters
    elements.activeFilters = document.getElementById('activeFilters');
    elements.activeFiltersTags = document.getElementById('activeFiltersTags');
    elements.clearAllFiltersBtn = document.getElementById('clearAllFiltersBtn');

    // Products container
    elements.productsContainer = document.getElementById('productsContainer');
    elements.loadingState = document.getElementById('loadingState');
    elements.emptyState = document.getElementById('emptyState');
    elements.resetFiltersBtn = document.getElementById('resetFiltersBtn');

    // Pagination
    elements.pagination = document.getElementById('pagination');
    elements.paginationPages = document.getElementById('paginationPages');
    elements.prevPage = document.getElementById('prevPage');
    elements.nextPage = document.getElementById('nextPage');
    elements.loadMoreBtn = document.getElementById('loadMoreBtn');

    // Quick view modal
    elements.quickViewModal = document.getElementById('quickViewModal');
    elements.quickViewTitle = document.getElementById('quickViewTitle');
    elements.quickViewBody = document.getElementById('quickViewBody');
    elements.closeQuickViewModal = document.getElementById('closeQuickViewModal');

    // Sidebar overlay (created dynamically)
    elements.sidebarOverlay = null;
  }

  /* ========================================
     PRODUCT DATA GENERATION
     ======================================== */
  function generateProductData() {
    const baseProducts = [
      // MMA
      { id: 1, name: 'Gants MMA Pro Fight', nameFr: 'Gants MMA Pro Fight', discipline: 'mma', brand: 'venum', price: 899, originalPrice: 1199, rating: 4.8, reviews: 124, badge: 'sale', stock: 'instock', image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=400&fit=crop', description: 'Gants MMA professionnels pour compétition et entraînement intensif. Cuir premium, mousse haute densité.' },
      { id: 2, name: 'Short MMA Fight Short', nameFr: 'Short MMA Fight Short', discipline: 'mma', brand: 'venum', price: 349, originalPrice: 449, rating: 4.7, reviews: 145, badge: 'sale', stock: 'instock', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=400&fit=crop', description: 'Short de combat MMA ultra-résistant, coutures renforcées, fentes latérales pour mobilité maximale.' },
      { id: 3, name: 'Rashguard MMA Compression', nameFr: 'Rashguard MMA Compression', discipline: 'mma', brand: 'hayabusa', price: 449, originalPrice: null, rating: 4.9, reviews: 89, badge: 'new', stock: 'instock', image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=400&fit=crop', description: 'Rashguard compression technologie avancée, anti-bactérien, régulation thermique.' },
      { id: 4, name: 'Protège-tibias MMA Gel', nameFr: 'Protège-tibias MMA Gel', discipline: 'mma', brand: 'fairtex', price: 599, originalPrice: 749, rating: 4.6, reviews: 67, badge: 'sale', stock: 'instock', image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=400&fit=crop', description: 'Protection tibiale gel absorbant les chocs, maintien parfait, légèreté extrême.' },

      // Boxe
      { id: 5, name: 'Gants Boxe 16oz Competition', nameFr: 'Gants Boxe 16oz Competition', discipline: 'boxing', brand: 'cleto', price: 799, originalPrice: 999, rating: 4.7, reviews: 156, badge: 'sale', stock: 'instock', image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=400&fit=crop', description: 'Gants boxe compétition 16oz, cuir Cleto Reyes authentique, mousse horsehair traditionnelle.' },
      { id: 6, name: 'Gants Boxe 12oz Sparring', nameFr: 'Gants Boxe 12oz Sparring', discipline: 'boxing', brand: 'winning', price: 1899, originalPrice: null, rating: 4.9, reviews: 203, badge: 'bestseller', stock: 'instock', image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=400&fit=crop', description: 'Gants sparring japonais Winning, protection maximale, durabilité légendaire.' },
      { id: 7, name: 'Bandages Boxe 4.5m Lot de 2', nameFr: 'Bandages Boxe 4.5m Lot de 2', discipline: 'boxing', brand: 'rdx', price: 149, originalPrice: 199, rating: 4.8, reviews: 312, badge: 'sale', stock: 'instock', image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=400&fit=crop', description: 'Bandages élastiques 4.5m, pouce renforcé, velcro large, lot de 2 couleurs.' },
      { id: 8, name: 'Casque Boxe Pro Full Face', nameFr: 'Casque Boxe Pro Full Face', discipline: 'boxing', brand: 'venum', price: 599, originalPrice: 749, rating: 4.5, reviews: 78, badge: 'sale', stock: 'lowstock', image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=400&fit=crop', description: 'Casque intégral protection max, mousse multi-couches, vision périphérique préservée.' },
      { id: 9, name: 'Protège-dents Gel Fit', nameFr: 'Protège-dents Gel Fit', discipline: 'boxing', brand: 'rdx', price: 199, originalPrice: null, rating: 4.5, reviews: 78, badge: 'new', stock: 'instock', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop', description: 'Protège-dents thermoformable gel, double couche, respirabilité optimale.' },

      // Muay Thai
      { id: 10, name: 'Gants Muay Thai 12oz', nameFr: 'Gants Muay Thai 12oz', discipline: 'muaythai', brand: 'fairtex', price: 849, originalPrice: null, rating: 4.9, reviews: 189, badge: 'bestseller', stock: 'instock', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop', description: 'Gants Muay Thai Fairtex cuir premium, paume ouverte pour clinch, pouce attaché.' },
      { id: 11, name: 'Protège-tibias Muay Thai Elite', nameFr: 'Protège-tibias Muay Thai Elite', discipline: 'muaythai', brand: 'topking', price: 649, originalPrice: null, rating: 4.9, reviews: 89, badge: 'bestseller', stock: 'instock', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop', description: 'Protège-tibias Top King, protection intégrale tibia-pied, sangles velcro sécurisées.' },
      { id: 12, name: 'Short Muay Thai Traditional', nameFr: 'Short Muay Thai Traditional', discipline: 'muaythai', brand: 'twins', price: 399, originalPrice: 499, rating: 4.8, reviews: 134, badge: 'sale', stock: 'instock', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=400&fit=crop', description: 'Short Muay Thai Twins coupe traditionnelle, satin premium, ceinture élastique large.' },
      { id: 13, name: 'Pads Muay Thai Focus Mitts', nameFr: 'Pads Muay Thai Focus Mitts', discipline: 'muaythai', brand: 'fairtex', price: 799, originalPrice: null, rating: 4.7, reviews: 92, badge: 'new', stock: 'instock', image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=400&fit=crop', description: 'Pattes d\'ours Fairtex courbées, mousse haute absorption, prise en main ergonomique.' },
      { id: 14, name: 'Corde à Sauter Vitesse', nameFr: 'Corde à Sauter Vitesse', discipline: 'muaythai', brand: 'rdx', price: 149, originalPrice: 199, rating: 4.6, reviews: 245, badge: 'sale', stock: 'instock', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=400&fit=crop', description: 'Corde à sauter roulements à billes, câble acier gainé, poignées aluminium.' },

      // Jiu-Jitsu
      { id: 15, name: 'Kimono JJB Compétition', nameFr: 'Kimono JJB Compétition', discipline: 'jiujitsu', brand: 'hayabusa', price: 1299, originalPrice: null, rating: 4.9, reviews: 67, badge: 'new', stock: 'instock', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=400&fit=crop', description: 'Kimono JJB IBJJF légal, ripstop ultra-léger, renforts genoux, poche ceinture.' },
      { id: 16, name: 'Kimono JJB Entraînement', nameFr: 'Kimono JJB Entraînement', discipline: 'jiujitsu', brand: 'venum', price: 799, originalPrice: 999, rating: 4.7, reviews: 156, badge: 'sale', stock: 'instock', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=400&fit=crop', description: 'Kimono entraînement quotidienne, coton perlé résistant, coutures triples.' },
      { id: 17, name: 'Rashguard JJB Long Sleeve', nameFr: 'Rashguard JJB Long Sleeve', discipline: 'jiujitsu', brand: 'hayabusa', price: 499, originalPrice: null, rating: 4.8, reviews: 112, badge: 'bestseller', stock: 'instock', image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=400&fit=crop', description: 'Rashguard manches longues compression, graphiques sublimés, coutures plates.' },
      { id: 18, name: 'Spats JJB Compression', nameFr: 'Spats JJB Compression', discipline: 'jiujitsu', brand: 'venum', price: 349, originalPrice: 449, rating: 4.6, reviews: 89, badge: 'sale', stock: 'instock', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=400&fit=crop', description: 'Leggings compression JJB, taille élastique, renforts genoux, anti-frottement.' },
      { id: 19, name: 'Ceinture JJB Grade', nameFr: 'Ceinture JJB Grade', discipline: 'jiujitsu', brand: 'venum', price: 199, originalPrice: null, rating: 4.9, reviews: 45, badge: 'new', stock: 'instock', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=400&fit=crop', description: 'Ceinture JJB tous grades (blanc à noir), coton épais, broderie grade incluse.' },

      // Kickboxing
      { id: 20, name: 'Gants Kickboxing 10oz', nameFr: 'Gants Kickboxing 10oz', discipline: 'kickboxing', brand: 'topking', price: 699, originalPrice: null, rating: 4.7, reviews: 98, badge: 'bestseller', stock: 'instock', image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=400&fit=crop', description: 'Gants kickboxing Top King, mousse IMF tech, ventilation paume, poignet renforcé.' },
      { id: 21, name: 'Protège-pieds Kickboxing', nameFr: 'Protège-pieds Kickboxing', discipline: 'kickboxing', brand: 'topking', price: 399, originalPrice: 499, rating: 4.5, reviews: 67, badge: 'sale', stock: 'lowstock', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop', description: 'Protège-pieds kickboxing semelle fine, cheville élastique, cuir synthétique premium.' },
      { id: 22, name: 'Short Kickboxing Pro', nameFr: 'Short Kickboxing Pro', discipline: 'kickboxing', brand: 'fairtex', price: 449, originalPrice: null, rating: 4.8, reviews: 123, badge: 'new', stock: 'instock', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=400&fit=crop', description: 'Short kickboxing Fairtex fentes latérales larges, ceinture velcro, logo brodé.' },
      { id: 23, name: 'Sac de Frappe 120cm', nameFr: 'Sac de Frappe 120cm', discipline: 'kickboxing', brand: 'rdx', price: 1499, originalPrice: 1899, rating: 4.6, reviews: 203, badge: 'sale', stock: 'instock', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=400&fit=crop', description: 'Sac frappe 120cm remplissage inclus, chaînes acier, cuir PU résistant déchirure.' },
      { id: 24, name: 'Protège-tibias Pieds Intégral', nameFr: 'Protège-tibias Pieds Intégral', discipline: 'kickboxing', brand: 'twins', price: 749, originalPrice: null, rating: 4.7, reviews: 89, badge: 'bestseller', stock: 'instock', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop', description: 'Protection tibias-pieds intégrale Twins, mousse haute densité, 3 sangles velcro.' },

      // Additional products for each category
      { id: 25, name: 'Gants MMA Sparring 7oz', nameFr: 'Gants MMA Sparring 7oz', discipline: 'mma', brand: 'rdx', price: 549, originalPrice: 699, rating: 4.6, reviews: 87, badge: 'sale', stock: 'instock', image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=400&fit=crop', description: 'Gants MMA sparring légers, paume ouverte, protection articulation métacarpienne.' },
      { id: 26, name: 'Cotte Mailles MMA', nameFr: 'Cotte Mailles MMA', discipline: 'mma', brand: 'venum', price: 899, originalPrice: null, rating: 4.4, reviews: 34, badge: 'new', stock: 'lowstock', image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=400&fit=crop', description: 'Plastron protection torso MMA, mousse absorbante, sangles ajustables, homologué IMMAF.' },
      { id: 27, name: 'Gants Boxe 10oz Sac', nameFr: 'Gants Boxe 10oz Sac', discipline: 'boxing', brand: 'rdx', price: 449, originalPrice: 599, rating: 4.5, reviews: 178, badge: 'sale', stock: 'instock', image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=400&fit=crop', description: 'Gants sac de frappe 10oz, mousse injectée, ventilation, poignet large velcro.' },
      { id: 28, name: 'Mitaines Boxe Focus', nameFr: 'Mitaines Boxe Focus', discipline: 'boxing', brand: 'cleto', price: 649, originalPrice: null, rating: 4.8, reviews: 56, badge: 'bestseller', stock: 'instock', image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=400&fit=crop', description: 'Mitaines focus Cleto Reyes, courbure anatomique, mousse multi-densité, cuir premium.' },
      { id: 29, name: 'Huile Muay Thai Liniment', nameFr: 'Huile Muay Thai Liniment', discipline: 'muaythai', brand: 'twins', price: 199, originalPrice: null, rating: 4.9, reviews: 234, badge: 'bestseller', stock: 'instock', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop', description: 'Huile liniment Twins traditionnelle, réchauffe muscles, prévient courbatures, 120ml.' },
      { id: 30, name: 'Short Muay Thai Femme', nameFr: 'Short Muay Thai Femme', discipline: 'muaythai', brand: 'fairtex', price: 379, originalPrice: 479, rating: 4.7, reviews: 89, badge: 'sale', stock: 'instock', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=400&fit=crop', description: 'Short Muay Thai coupe femme Fairtex, taille haute, fentes latérales, tissu respirant.' },
      { id: 31, name: 'Kimono JJB Enfant', nameFr: 'Kimono JJB Enfant', discipline: 'jiujitsu', brand: 'venum', price: 549, originalPrice: 699, rating: 4.8, reviews: 67, badge: 'sale', stock: 'instock', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=400&fit=crop', description: 'Kimono JJB enfants tailles 000-4, coton perlé léger, renforts genoux, ceinture blanche incluse.' },
      { id: 32, name: 'Sac Frappe Enfant 80cm', nameFr: 'Sac Frappe Enfant 80cm', discipline: 'kickboxing', brand: 'rdx', price: 899, originalPrice: 1199, rating: 4.5, reviews: 45, badge: 'sale', stock: 'lowstock', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=400&fit=crop', description: 'Sac frappe junior 80cm, remplissage mousse souple, hauteur ajustable, base lestée.' }
    ];

    // Calculate counts
    state.categories.forEach(cat => {
      cat.count = baseProducts.filter(p => p.discipline === cat.id).length;
    });

    state.brands.forEach(brand => {
      brand.count = baseProducts.filter(p => p.brand === brand.id).length;
    });

    // Count availability
    const instock = baseProducts.filter(p => p.stock === 'instock').length;
    const lowstock = baseProducts.filter(p => p.stock === 'lowstock').length;
    const preorder = baseProducts.filter(p => p.stock === 'preorder').length;

    if (elements.instockCount) elements.instockCount.textContent = instock;
    if (elements.lowstockCount) elements.lowstockCount.textContent = lowstock;
    if (elements.preorderCount) elements.preorderCount.textContent = preorder;

    return baseProducts;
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

  function formatCurrency(amount) {
    return formatNumber(amount) + ' MAD';
  }

  function getTranslation(key) {
    const translations = {
      ar: {
        'PRODUCTS_FOUND': 'produits trouvés',
        'FILTERED_IN': 'filtré en',
        'MS': 'ms',
        'NO_PRODUCTS': 'Aucun produit trouvé',
        'TRY_CHANGING': 'Essayez de modifier vos filtres ou votre recherche',
        'RESET_FILTERS': 'Réinitialiser les filtres',
        'QUICK_VIEW': 'Vue rapide',
        'ADD_TO_CART': 'Ajouter au panier',
        'ADD_TO_WISHLIST': 'Ajouter aux favoris',
        'IN_STOCK': 'En stock',
        'LOW_STOCK': 'Stock faible',
        'PRE_ORDER': 'Précommande',
        'OUT_OF_STOCK': 'Rupture de stock',
        'REVIEWS': 'avis',
        'SORT_RELEVANCE': 'Pertinence',
        'SORT_NEWEST': 'Nouveautés',
        'SORT_PRICE_ASC': 'Prix croissant',
        'SORT_PRICE_DESC': 'Prix décroissant',
        'SORT_RATING': 'Mieux notés',
        'SORT_BESTSELLING': 'Best-sellers',
        'SORT_NAME_ASC': 'Nom A-Z',
        'SORT_NAME_DESC': 'Nom Z-A',
        'LOAD_MORE': 'Charger plus',
        'DISCIPLINES': 'Disciplines',
        'BRANDS': 'Marques',
        'PRICE': 'Prix',
        'AVAILABILITY': 'Disponibilité',
        'FEATURES': 'Caractéristiques',
        'CLEAR_FILTERS': 'Effacer tous les filtres',
        'ACTIVE_FILTERS': 'Filtres actifs',
        'CLEAR_ALL': 'Tout effacer',
        'GRID_VIEW': 'Vue grille',
        'LIST_VIEW': 'Vue liste'
      },
      fr: {
        'PRODUCTS_FOUND': 'produits trouvés',
        'FILTERED_IN': 'filtré en',
        'MS': 'ms',
        'NO_PRODUCTS': 'Aucun produit trouvé',
        'TRY_CHANGING': 'Essayez de modifier vos filtres ou votre recherche',
        'RESET_FILTERS': 'Réinitialiser les filtres',
        'QUICK_VIEW': 'Vue rapide',
        'ADD_TO_CART': 'Ajouter au panier',
        'ADD_TO_WISHLIST': 'Ajouter aux favoris',
        'IN_STOCK': 'En stock',
        'LOW_STOCK': 'Stock faible',
        'PRE_ORDER': 'Précommande',
        'OUT_OF_STOCK': 'Rupture de stock',
        'REVIEWS': 'avis',
        'SORT_RELEVANCE': 'Pertinence',
        'SORT_NEWEST': 'Nouveautés',
        'SORT_PRICE_ASC': 'Prix croissant',
        'SORT_PRICE_DESC': 'Prix décroissant',
        'SORT_RATING': 'Mieux notés',
        'SORT_BESTSELLING': 'Best-sellers',
        'SORT_NAME_ASC': 'Nom A-Z',
        'SORT_NAME_DESC': 'Nom Z-A',
        'LOAD_MORE': 'Charger plus',
        'DISCIPLINES': 'Disciplines',
        'BRANDS': 'Marques',
        'PRICE': 'Prix',
        'AVAILABILITY': 'Disponibilité',
        'FEATURES': 'Caractéristiques',
        'CLEAR_FILTERS': 'Effacer tous les filtres',
        'ACTIVE_FILTERS': 'Filtres actifs',
        'CLEAR_ALL': 'Tout effacer',
        'GRID_VIEW': 'Vue grille',
        'LIST_VIEW': 'Vue liste'
      }
    };
    return translations[state.lang]?.[key] || translations.fr[key] || key;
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

    // Initialize product data
    state.allProducts = generateProductData();
    state.filteredProducts = [...state.allProducts];

    // Build filter UI
    renderDisciplineFilters();
    renderBrandFilters();

    // Setup event listeners
    setupEventListeners();

    // Handle URL params
    handleUrlParams();

    // Initial render
    applyFilters();
    renderProducts();
    updateActiveFiltersDisplay();
    updateMobileFilterBadge();

    // Sync with global language
    const originalSetLang = window.setLangAttribute || function() {};
    window.setLangAttribute = function(lang) {
      originalSetLang(lang);
      state.lang = lang;
      renderDisciplineFilters();
      renderBrandFilters();
      renderProducts();
      updateActiveFiltersDisplay();
    };

    console.log('Combat Arena Products Page initialized');
  }

  /* ========================================
     URL PARAMS HANDLING
     ======================================== */
  function handleUrlParams() {
    const params = new URLSearchParams(window.location.search);

    // Category filter
    const cat = params.get('cat');
    if (cat && state.categories.some(c => c.id === cat)) {
      state.filters.disciplines = [cat];
      state.activeCategory = cat;
    }

    // Sort
    const sort = params.get('sort');
    if (sort && ['relevance', 'newest', 'price-asc', 'price-desc', 'rating', 'bestselling', 'name-asc', 'name-desc'].includes(sort)) {
      state.sortBy = sort;
      if (elements.sortSelect) elements.sortSelect.value = sort;
    }

    // Search query
    const q = params.get('q');
    if (q) {
      state.filters.search = q;
      if (elements.filterSearch) elements.filterSearch.value = q;
    }

    // View mode
    const view = params.get('view');
    if (view && ['grid', 'list'].includes(view)) {
      state.viewMode = view;
    }

    // Price range
    const min = params.get('min');
    const max = params.get('max');
    if (min && !isNaN(parseInt(min))) {
      state.filters.priceMin = parseInt(min);
      if (elements.priceMin) elements.priceMin.value = state.filters.priceMin;
      if (elements.priceSliderMin) elements.priceSliderMin.value = state.filters.priceMin;
    }
    if (max && !isNaN(parseInt(max))) {
      state.filters.priceMax = parseInt(max);
      if (elements.priceMax) elements.priceMax.value = state.filters.priceMax;
      if (elements.priceSliderMax) elements.priceSliderMax.value = state.filters.priceMax;
    }
  }

  function updateUrlParams() {
    const params = new URLSearchParams();

    if (state.filters.disciplines.length === 1) {
      params.set('cat', state.filters.disciplines[0]);
    }

    if (state.sortBy !== 'relevance') {
      params.set('sort', state.sortBy);
    }

    if (state.filters.search) {
      params.set('q', state.filters.search);
    }

    if (state.viewMode !== 'grid') {
      params.set('view', state.viewMode);
    }

    if (state.filters.priceMin > 0) {
      params.set('min', state.filters.priceMin);
    }
    if (state.filters.priceMax < 5000) {
      params.set('max', state.filters.priceMax);
    }

    const newUrl = `${window.location.pathname}${params.toString() ? '?' + params.toString() : ''}`;
    window.history.replaceState({}, '', newUrl);
  }

  /* ========================================
     RENDER FILTER UI
     ======================================== */
  function renderDisciplineFilters() {
    if (!elements.disciplineFilters) return;

    elements.disciplineFilters.innerHTML = state.categories.map(cat => `
      <span class="discipline-pill">
        <input type="checkbox" name="disciplines" value="${cat.id}" id="disc-${cat.id}" ${state.filters.disciplines.includes(cat.id) ? 'checked' : ''}>
        <label for="disc-${cat.id}">${state.lang === 'ar' ? cat.name : cat.nameFr}</label>
      </span>
    `).join('');

    $$('input[name="disciplines"]', elements.disciplineFilters).forEach(input => {
      input.addEventListener('change', handleDisciplineFilterChange);
    });
  }

  function renderBrandFilters() {
    if (!elements.brandFilters) return;

    // Only show brands with products
    const activeBrands = state.brands.filter(b => b.count > 0);

    elements.brandFilters.innerHTML = activeBrands.map(brand => `
      <label class="checkbox-label filter-checkbox">
        <input type="checkbox" name="brands" value="${brand.id}" ${state.filters.brands.includes(brand.id) ? 'checked' : ''}>
        <span class="checkmark"></span>
        ${brand.name}
        <span class="filter-count">(${brand.count})</span>
      </label>
    `).join('');

    $$('input[name="brands"]', elements.brandFilters).forEach(input => {
      input.addEventListener('change', handleBrandFilterChange);
    });
  }

  /* ========================================
     EVENT LISTENERS
     ======================================== */
  function setupEventListeners() {
    // Search input
    if (elements.filterSearch) {
      let searchDebounce;
      elements.filterSearch.addEventListener('input', function() {
        clearTimeout(searchDebounce);
        searchDebounce = setTimeout(() => {
          state.filters.search = this.value.trim().toLowerCase();
          state.currentPage = 1;
          applyFilters();
          renderProducts();
          updateActiveFiltersDisplay();
          updateMobileFilterBadge();
          updateUrlParams();
        }, 300);
      });
    }

    // Price inputs
    [elements.priceMin, elements.priceMax].forEach(input => {
      if (input) {
        input.addEventListener('change', function() {
          const min = parseInt(elements.priceMin?.value) || 0;
          const max = parseInt(elements.priceMax?.value) || 5000;

          if (min > max) {
            if (this === elements.priceMin) {
              elements.priceMin.value = max;
              if (elements.priceSliderMin) elements.priceSliderMin.value = max;
            } else {
              elements.priceMax.value = min;
              if (elements.priceSliderMax) elements.priceSliderMax.value = min;
            }
          }

          state.filters.priceMin = parseInt(elements.priceMin?.value) || 0;
          state.filters.priceMax = parseInt(elements.priceMax?.value) || 5000;

          if (elements.priceSliderMin) elements.priceSliderMin.value = state.filters.priceMin;
          if (elements.priceSliderMax) elements.priceSliderMax.value = state.filters.priceMax;
          updatePriceRangeDisplay();

          state.currentPage = 1;
          applyFilters();
          renderProducts();
          updateActiveFiltersDisplay();
          updateMobileFilterBadge();
          updateUrlParams();
        });
      }
    });

    // Price sliders
    [elements.priceSliderMin, elements.priceSliderMax].forEach(slider => {
      if (slider) {
        slider.addEventListener('input', function() {
          let min = parseInt(elements.priceSliderMin?.value) || 0;
          let max = parseInt(elements.priceSliderMax?.value) || 5000;

          if (min > max) {
            if (this === elements.priceSliderMin) {
              min = max;
              elements.priceSliderMin.value = max;
            } else {
              max = min;
              elements.priceSliderMax.value = min;
            }
          }

          state.filters.priceMin = min;
          state.filters.priceMax = max;

          if (elements.priceMin) elements.priceMin.value = min;
          if (elements.priceMax) elements.priceMax.value = max;
          updatePriceRangeDisplay();
        });

        slider.addEventListener('change', function() {
          state.currentPage = 1;
          applyFilters();
          renderProducts();
          updateActiveFiltersDisplay();
          updateMobileFilterBadge();
          updateUrlParams();
        });
      }
    });

    // Availability checkboxes
    $$('input[name="availability"]', elements.filtersForm).forEach(input => {
      input.addEventListener('change', handleAvailabilityChange);
    });

    // Feature checkboxes
    $$('input[name="features"]', elements.filtersForm).forEach(input => {
      input.addEventListener('change', handleFeatureChange);
    });

    // Clear filters button
    if (elements.clearFiltersBtn) {
      elements.clearFiltersBtn.addEventListener('click', clearAllFilters);
    }

    // View toggle
    elements.viewBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        state.viewMode = this.dataset.view;
        elements.viewBtns.forEach(b => b.classList.toggle('active', b === this));
        elements.productsContainer.classList.toggle('list-view', state.viewMode === 'list');
        updateUrlParams();
      });
    });

    // Sort select
    if (elements.sortSelect) {
      elements.sortSelect.addEventListener('change', function() {
        state.sortBy = this.value;
        state.currentPage = 1;
        applyFilters();
        renderProducts();
        updateUrlParams();
      });
    }

    // Active filters clear all
    if (elements.clearAllFiltersBtn) {
      elements.clearAllFiltersBtn.addEventListener('click', clearAllFilters);
    }

    // Pagination
    if (elements.prevPage) {
      elements.prevPage.addEventListener('click', () => {
        if (state.currentPage > 1) {
          state.currentPage--;
          renderProducts();
          scrollToProducts();
        }
      });
    }

    if (elements.nextPage) {
      elements.nextPage.addEventListener('click', () => {
        const totalPages = Math.ceil(state.filteredProducts.length / state.productsPerPage);
        if (state.currentPage < totalPages) {
          state.currentPage++;
          renderProducts();
          scrollToProducts();
        }
      });
    }

    // Pagination pages (delegated)
    if (elements.paginationPages) {
      elements.paginationPages.addEventListener('click', function(e) {
        const pageBtn = e.target.closest('.pagination-page');
        if (pageBtn && !pageBtn.classList.contains('active')) {
          state.currentPage = parseInt(pageBtn.dataset.page, 10);
          renderProducts();
          scrollToProducts();
        }
      });
    }

    // Load more button
    if (elements.loadMoreBtn) {
      elements.loadMoreBtn.addEventListener('click', () => {
        state.productsPerPage += 12;
        renderProducts();
      });
    }

    // Reset filters from empty state
    if (elements.resetFiltersBtn) {
      elements.resetFiltersBtn.addEventListener('click', clearAllFilters);
    }

    // Quick view modal close
    if (elements.closeQuickViewModal) {
      elements.closeQuickViewModal.addEventListener('click', () => closeModal(elements.quickViewModal));
    }

    // Quick view modal overlay click
    if (elements.quickViewModal) {
      elements.quickViewModal.addEventListener('click', function(e) {
        if (e.target === this) closeModal(this);
      });
    }

    // Mobile sidebar toggle
    if (elements.mobileFilterToggle) {
      elements.mobileFilterToggle.addEventListener('click', toggleMobileSidebar);
    }

    // Desktop sidebar toggle
    if (elements.sidebarToggle) {
      elements.sidebarToggle.addEventListener('click', toggleDesktopSidebar);
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeydown);

    // Window resize
    window.addEventListener('resize', handleResize);
  }

  function handleDisciplineFilterChange(e) {
    const value = e.target.value;
    if (e.target.checked) {
      state.filters.disciplines.push(value);
    } else {
      state.filters.disciplines = state.filters.disciplines.filter(d => d !== value);
    }
    state.currentPage = 1;
    applyFilters();
    renderProducts();
    updateActiveFiltersDisplay();
    updateMobileFilterBadge();
    updateUrlParams();
  }

  function handleBrandFilterChange(e) {
    const value = e.target.value;
    if (e.target.checked) {
      state.filters.brands.push(value);
    } else {
      state.filters.brands = state.filters.brands.filter(b => b !== value);
    }
    state.currentPage = 1;
    applyFilters();
    renderProducts();
    updateActiveFiltersDisplay();
    updateMobileFilterBadge();
    updateUrlParams();
  }

  function handleAvailabilityChange(e) {
    const value = e.target.value;
    if (e.target.checked) {
      if (!state.filters.availability.includes(value)) {
        state.filters.availability.push(value);
      }
    } else {
      state.filters.availability = state.filters.availability.filter(a => a !== value);
      // Ensure at least one is checked
      if (state.filters.availability.length === 0) {
        e.target.checked = true;
        state.filters.availability.push(value);
        window.CombatArena?.showToast?.('Au moins un filtre de disponibilité requis', 'warning');
        return;
      }
    }
    state.currentPage = 1;
    applyFilters();
    renderProducts();
    updateActiveFiltersDisplay();
    updateMobileFilterBadge();
    updateUrlParams();
  }

  function handleFeatureChange(e) {
    const value = e.target.value;
    if (e.target.checked) {
      state.filters.features.push(value);
    } else {
      state.filters.features = state.filters.features.filter(f => f !== value);
    }
    state.currentPage = 1;
    applyFilters();
    renderProducts();
    updateActiveFiltersDisplay();
    updateMobileFilterBadge();
    updateUrlParams();
  }

  function clearAllFilters() {
    state.filters = {
      search: '',
      disciplines: [],
      priceMin: 0,
      priceMax: 5000,
      brands: [],
      availability: ['instock'],
      features: []
    };

    // Reset UI
    if (elements.filterSearch) elements.filterSearch.value = '';
    if (elements.priceMin) elements.priceMin.value = 0;
    if (elements.priceMax) elements.priceMax.value = 5000;
    if (elements.priceSliderMin) elements.priceSliderMin.value = 0;
    if (elements.priceSliderMax) elements.priceSliderMax.value = 5000;
    updatePriceRangeDisplay();

    $$('input[name="disciplines"]', elements.disciplineFilters).forEach(input => input.checked = false);
    $$('input[name="brands"]', elements.brandFilters).forEach(input => input.checked = false);
    $$('input[name="availability"]', elements.filtersForm).forEach(input => {
      input.checked = input.value === 'instock';
    });
    $$('input[name="features"]', elements.filtersForm).forEach(input => input.checked = false);

    state.currentPage = 1;
    state.sortBy = 'relevance';
    if (elements.sortSelect) elements.sortSelect.value = 'relevance';

    applyFilters();
    renderProducts();
    updateActiveFiltersDisplay();
    updateMobileFilterBadge();
    updateUrlParams();

    window.CombatArena?.showToast?.('Filtres réinitialisés', 'success');
  }

  function updatePriceRangeDisplay() {
    if (elements.priceRangeDisplay) {
      elements.priceRangeDisplay.textContent = `${formatNumber(state.filters.priceMin)} - ${formatNumber(state.filters.priceMax)}`;
    }
  }

  /* ========================================
     FILTERING & SORTING LOGIC
     ======================================== */
  function applyFilters() {
    state.filterStartTime = performance.now();
    state.isLoading = true;
    showLoading(true);

    // Simulate async filtering
    setTimeout(() => {
      let filtered = [...state.allProducts];

      // Search filter
      if (state.filters.search) {
        const search = state.filters.search.toLowerCase();
        filtered = filtered.filter(p =>
          p.name.toLowerCase().includes(search) ||
          p.nameFr.toLowerCase().includes(search) ||
          p.brand.toLowerCase().includes(search) ||
          p.discipline.toLowerCase().includes(search)
        );
      }

      // Discipline filter
      if (state.filters.disciplines.length > 0) {
        filtered = filtered.filter(p => state.filters.disciplines.includes(p.discipline));
      }

      // Brand filter
      if (state.filters.brands.length > 0) {
        filtered = filtered.filter(p => state.filters.brands.includes(p.brand));
      }

      // Price filter
      filtered = filtered.filter(p => p.price >= state.filters.priceMin && p.price <= state.filters.priceMax);

      // Availability filter
      if (state.filters.availability.length > 0) {
        filtered = filtered.filter(p => state.filters.availability.includes(p.stock));
      }

      // Features filter
      if (state.filters.features.length > 0) {
        filtered = filtered.filter(p => {
          return state.filters.features.every(f => {
            switch (f) {
              case 'new': return p.badge === 'new';
              case 'bestseller': return p.badge === 'bestseller';
              case 'sale': return p.badge === 'sale';
              case 'free-shipping': return p.price >= 500; // Free shipping over 500 MAD
              default: return true;
            }
          });
        });
      }

      // Sort
      filtered.sort((a, b) => {
        switch (state.sortBy) {
          case 'newest':
            return b.id - a.id; // Newer products have higher IDs
          case 'price-asc':
            return a.price - b.price;
          case 'price-desc':
            return b.price - a.price;
          case 'rating':
            return b.rating - a.rating;
          case 'bestselling':
            return b.reviews - a.reviews;
          case 'name-asc':
            return (state.lang === 'ar' ? a.name : a.nameFr).localeCompare(state.lang === 'ar' ? b.name : b.nameFr);
          case 'name-desc':
            return (state.lang === 'ar' ? b.name : b.nameFr).localeCompare(state.lang === 'ar' ? a.name : a.nameFr);
          case 'relevance':
          default:
            // Relevance: boost exact matches, then by rating * reviews
            return (b.rating * Math.log(b.reviews + 1)) - (a.rating * Math.log(a.reviews + 1));
        }
      });

      state.filteredProducts = filtered;
      state.isLoading = false;
      showLoading(false);

      const filterTime = Math.round(performance.now() - state.filterStartTime);
      updateResultsInfo(filterTime);
    }, 50); // Small delay to show loading state
  }

  function showLoading(show) {
    if (elements.loadingState) {
      elements.loadingState.hidden = !show;
    }
    if (elements.productsContainer) {
      elements.productsContainer.style.opacity = show ? '0.5' : '1';
      elements.productsContainer.style.pointerEvents = show ? 'none' : 'auto';
    }
  }

  function updateResultsInfo(filterTime) {
    if (elements.resultsCount) {
      const count = state.filteredProducts.length;
      elements.resultsCount.textContent = `${formatNumber(count)} ${getTranslation('PRODUCTS_FOUND')}`;
    }
    if (elements.resultsTime && elements.filterTime) {
      elements.resultsTime.hidden = false;
      elements.filterTime.textContent = filterTime;
    }
  }

  /* ========================================
     RENDER PRODUCTS
     ======================================== */
  function renderProducts() {
    if (!elements.productsContainer) return;

    const start = (state.currentPage - 1) * state.productsPerPage;
    const end = start + state.productsPerPage;
    state.displayedProducts = state.filteredProducts.slice(start, end);

    // Show/hide empty state
    if (state.filteredProducts.length === 0) {
      elements.productsContainer.innerHTML = '';
      elements.productsContainer.hidden = true;
      if (elements.emptyState) elements.emptyState.hidden = false;
      if (elements.pagination) elements.pagination.hidden = true;
      if (elements.loadMoreBtn) elements.loadMoreBtn.hidden = true;
      return;
    }

    if (elements.emptyState) elements.emptyState.hidden = true;
    elements.productsContainer.hidden = false;

    // Generate product cards
    elements.productsContainer.innerHTML = state.displayedProducts.map(product => `
      <article class="product-card" role="listitem" data-product-id="${product.id}">
        <div class="product-image-wrapper">
          <img src="${product.image}" alt="${state.lang === 'ar' ? product.name : product.nameFr}" class="product-image" loading="lazy">
          ${product.badge ? `<span class="product-badge badge-${product.badge}">${getBadgeText(product.badge)}</span>` : ''}
          <button class="product-quick-view" data-product-id="${product.id}" aria-label="${getTranslation('QUICK_VIEW')}">
            ${getTranslation('QUICK_VIEW')}
          </button>
          <button class="product-wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}" data-product-id="${product.id}" aria-label="${getTranslation('ADD_TO_WISHLIST')}" aria-pressed="${isInWishlist(product.id)}">
            <svg viewBox="0 0 24 24" fill="${isInWishlist(product.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
        <div class="product-info">
          <span class="product-discipline">${getDisciplineLabel(product.discipline)}</span>
          <h3 class="product-name">${state.lang === 'ar' ? product.name : product.nameFr}</h3>
          <div class="product-rating">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <span>${product.rating}</span>
            <span class="rating-count">(${product.reviews} ${getTranslation('REVIEWS')})</span>
          </div>
          <div class="product-price">
            <span class="price-current">${formatCurrency(product.price)}</span>
            ${product.originalPrice ? `<span class="price-original">${formatCurrency(product.originalPrice)}</span>` : ''}
          </div>
          <button class="btn btn-primary product-add-cart" data-product-id="${product.id}">
            <span>${getTranslation('ADD_TO_CART')}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
            </svg>
          </button>
        </div>
      </article>
    `).join('');

    // Add event listeners to new elements
    $$('.product-quick-view', elements.productsContainer).forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        openQuickViewModal(parseInt(this.dataset.productId, 10));
      });
    });

    $$('.product-wishlist-btn', elements.productsContainer).forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleWishlist(parseInt(this.dataset.productId, 10));
      });
    });

    $$('.product-add-cart', elements.productsContainer).forEach(btn => {
      btn.addEventListener('click', function() {
        addToCart(parseInt(this.dataset.productId, 10));
      });
    });

    // Render pagination
    renderPagination();

    // Show/hide load more button
    if (elements.loadMoreBtn) {
      elements.loadMoreBtn.hidden = end >= state.filteredProducts.length;
    }
  }

  function getBadgeText(badge) {
    const texts = {
      sale: getTranslation('SORT_BESTSELLING'), // Using existing translation
      new: 'NOUVEAU',
      bestseller: 'BEST-SELLER'
    };
    return texts[badge] || badge.toUpperCase();
  }

  function getDisciplineLabel(discipline) {
    const cat = state.categories.find(c => c.id === discipline);
    return cat ? (state.lang === 'ar' ? cat.name : cat.nameFr) : discipline;
  }

  function isInWishlist(productId) {
    const wishlist = JSON.parse(localStorage.getItem('combatArenaWishlist') || '[]');
    return wishlist.some(item => item.id === productId);
  }

  function toggleWishlist(productId) {
    const product = state.allProducts.find(p => p.id === productId);
    if (!product) return;

    let wishlist = JSON.parse(localStorage.getItem('combatArenaWishlist') || '[]');
    const index = wishlist.findIndex(item => item.id === productId);

    if (index >= 0) {
      wishlist.splice(index, 1);
      window.CombatArena?.showToast?.('Retiré des favoris', 'success');
    } else {
      wishlist.push({
        id: product.id,
        name: product.name,
        nameFr: product.nameFr,
        discipline: getDisciplineLabel(product.discipline),
        price: product.price,
        originalPrice: product.originalPrice,
        badge: product.badge,
        image: product.image,
        addedAt: new Date().toISOString()
      });
      window.CombatArena?.showToast?.('Ajouté aux favoris', 'success');
    }

    localStorage.setItem('combatArenaWishlist', JSON.stringify(wishlist));

    // Update button states
    $$(`.product-wishlist-btn[data-product-id="${productId}"]`).forEach(btn => {
      const isActive = wishlist.some(item => item.id === productId);
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive);
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', isActive ? 'currentColor' : 'none');
    });

    // Update wishlist count in header if available
    if (window.CombatArenaAccount) {
      window.CombatArenaAccount.state.user.wishlistCount = wishlist.length;
      window.CombatArenaAccount.renderProfile?.();
    }
  }

  function addToCart(productId) {
    const product = state.allProducts.find(p => p.id === productId);
    if (!product) return;

    window.CombatArena?.addToCart?.(1);
    window.CombatArena?.showToast?.(`${state.lang === 'ar' ? product.name : product.nameFr} ajouté au panier`, 'success');
  }

  /* ========================================
     PAGINATION
     ======================================== */
  function renderPagination() {
    if (!elements.pagination || !elements.paginationPages) return;

    const totalPages = Math.ceil(state.filteredProducts.length / state.productsPerPage);

    if (totalPages <= 1) {
      elements.pagination.hidden = true;
      return;
    }

    elements.pagination.hidden = false;

    // Prev/Next buttons
    if (elements.prevPage) {
      elements.prevPage.disabled = state.currentPage === 1;
    }
    if (elements.nextPage) {
      elements.nextPage.disabled = state.currentPage === totalPages;
    }

    // Page numbers
    const maxVisible = 5;
    let startPage = Math.max(1, state.currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage + 1 < maxVisible) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    let html = '';

    if (startPage > 1) {
      html += `<button class="pagination-page" data-page="1">1</button>`;
      if (startPage > 2) {
        html += `<span class="pagination-ellipsis">...</span>`;
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      html += `<button class="pagination-page ${i === state.currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        html += `<span class="pagination-ellipsis">...</span>`;
      }
      html += `<button class="pagination-page" data-page="${totalPages}">${totalPages}</button>`;
    }

    elements.paginationPages.innerHTML = html;
  }

  function scrollToProducts() {
    const toolbar = document.querySelector('.results-toolbar');
    if (toolbar) {
      toolbar.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ========================================
     ACTIVE FILTERS DISPLAY
     ======================================== */
  function updateActiveFiltersDisplay() {
    if (!elements.activeFilters || !elements.activeFiltersTags) return;

    const tags = [];

    // Search
    if (state.filters.search) {
      tags.push({ type: 'search', label: `Recherche: "${state.filters.search}"`, value: state.filters.search });
    }

    // Disciplines
    state.filters.disciplines.forEach(d => {
      const cat = state.categories.find(c => c.id === d);
      if (cat) tags.push({ type: 'discipline', label: cat.name, value: d });
    });

    // Brands
    state.filters.brands.forEach(b => {
      const brand = state.brands.find(br => br.id === b);
      if (brand) tags.push({ type: 'brand', label: brand.name, value: b });
    })

    // Price
    if (state.filters.priceMin > 0 || state.filters.priceMax < 5000) {
      tags.push({ type: 'price', label: `${formatNumber(state.filters.priceMin)} - ${formatNumber(state.filters.priceMax)} MAD`, value: 'price' });
    }

    // Availability
    state.filters.availability.forEach(a => {
      if (a !== 'instock' || state.filters.availability.length > 1) {
        const labels = { instock: 'En stock', lowstock: 'Stock faible', preorder: 'Précommande' };
        tags.push({ type: 'availability', label: labels[a], value: a });
      }
    });

    // Features
    state.filters.features.forEach(f => {
      const labels = { new: 'Nouveautés', bestseller: 'Best-sellers', sale: 'En promotion', 'free-shipping': 'Livraison gratuite' };
      tags.push({ type: 'feature', label: labels[f], value: f });
    });

    if (tags.length > 0) {
      elements.activeFilters.hidden = false;
      elements.activeFiltersTags.innerHTML = tags.map(tag => `
        <span class="active-filter-tag" data-filter-type="${tag.type}" data-filter-value="${tag.value}">
          ${tag.label}
          <button type="button" aria-label="Supprimer ${tag.label}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </span>
      `).join('');

      // Add click handlers for removing individual filters
      $$('.active-filter-tag button', elements.activeFiltersTags).forEach(btn => {
        btn.addEventListener('click', function(e) {
          e.stopPropagation();
          const tag = this.closest('.active-filter-tag');
          removeFilter(tag.dataset.filterType, tag.dataset.filterValue);
        });
      });
    } else {
      elements.activeFilters.hidden = true;
    }
  }

  function removeFilter(type, value) {
    switch (type) {
      case 'search':
        state.filters.search = '';
        if (elements.filterSearch) elements.filterSearch.value = '';
        break;
      case 'discipline':
        state.filters.disciplines = state.filters.disciplines.filter(d => d !== value);
        $$(`input[name="disciplines"][value="${value}"]`).forEach(input => {
          input.checked = false;
          // Also update the label's visual state
          const label = input.nextElementSibling;
          if (label) label.style.cssText = '';
        });
        break;
      case 'brand':
        state.filters.brands = state.filters.brands.filter(b => b !== value);
        $$(`input[name="brands"][value="${value}"]`).forEach(input => input.checked = false);
        break;
      case 'price':
        state.filters.priceMin = 0;
        state.filters.priceMax = 5000;
        if (elements.priceMin) elements.priceMin.value = 0;
        if (elements.priceMax) elements.priceMax.value = 5000;
        if (elements.priceSliderMin) elements.priceSliderMin.value = 0;
        if (elements.priceSliderMax) elements.priceSliderMax.value = 5000;
        updatePriceRangeDisplay();
        break;
      case 'availability':
        state.filters.availability = state.filters.availability.filter(a => a !== value);
        $$(`input[name="availability"][value="${value}"]`).forEach(input => input.checked = false);
        // Ensure at least one
        if (state.filters.availability.length === 0) {
          state.filters.availability.push('instock');
          $$(`input[name="availability"][value="instock"]`).forEach(input => input.checked = true);
        }
        break;
      case 'feature':
        state.filters.features = state.filters.features.filter(f => f !== value);
        $$(`input[name="features"][value="${value}"]`).forEach(input => input.checked = false);
        break;
    }

    state.currentPage = 1;
    applyFilters();
    renderProducts();
    updateActiveFiltersDisplay();
    updateMobileFilterBadge();
    updateUrlParams();
  }

  function updateMobileFilterBadge() {
    const activeCount =
      (state.filters.search ? 1 : 0) +
      state.filters.disciplines.length +
      state.filters.brands.length +
      (state.filters.priceMin > 0 || state.filters.priceMax < 5000 ? 1 : 0) +
      state.filters.availability.filter(a => a !== 'instock').length +
      state.filters.features.length;

    if (elements.mobileFilterBadge) {
      if (activeCount > 0) {
        elements.mobileFilterBadge.hidden = false;
        elements.mobileFilterBadge.textContent = activeCount > 9 ? '9+' : activeCount;
      } else {
        elements.mobileFilterBadge.hidden = true;
      }
    }
  }

  /* ========================================
     QUICK VIEW MODAL
     ======================================== */
  function openQuickViewModal(productId) {
    const product = state.allProducts.find(p => p.id === productId);
    if (!product) return;

    state.quickViewProductId = productId;

    if (elements.quickViewTitle) {
      elements.quickViewTitle.textContent = state.lang === 'ar' ? product.name : product.nameFr;
    }

    if (elements.quickViewBody) {
      elements.quickViewBody.innerHTML = `
        <div class="quick-view-grid">
          <div class="quick-view-image">
            <img src="${product.image}" alt="${state.lang === 'ar' ? product.name : product.nameFr}">
            ${product.badge ? `<span class="product-badge badge-${product.badge}">${getBadgeText(product.badge)}</span>` : ''}
          </div>
          <div class="quick-view-info">
            <span class="product-discipline">${getDisciplineLabel(product.discipline)}</span>
            <h3 class="product-name">${state.lang === 'ar' ? product.name : product.nameFr}</h3>
            <div class="product-rating">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              <span>${product.rating}</span>
              <span class="rating-count">(${product.reviews} ${getTranslation('REVIEWS')})</span>
            </div>
            <div class="product-price">
              <span class="price-current">${formatCurrency(product.price)}</span>
              ${product.originalPrice ? `<span class="price-original">${formatCurrency(product.originalPrice)}</span>` : ''}
            </div>
            <p class="quick-view-desc">${product.description}</p>
            <div class="quick-view-actions">
              <div class="quantity-selector">
                <label>${getTranslation('QUICK_VIEW') === 'Vue rapide' ? 'Quantité' : 'Quantity'}</label>
                <div class="qty-controls">
                  <button class="qty-btn qty-minus" aria-label="Diminuer">−</button>
                  <input type="number" class="qty-input" value="1" min="1" max="99" aria-label="Quantité">
                  <button class="qty-btn qty-plus" aria-label="Augmenter">+</button>
                </div>
              </div>
              <button class="btn btn-primary btn-lg quick-view-add-cart" style="width: 100%; justify-content: center;">
                <span>${getTranslation('ADD_TO_CART')}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                </svg>
              </button>
              <button class="btn btn-secondary btn-lg quick-view-wishlist ${isInWishlist(product.id) ? 'active' : ''}" style="width: 100%; justify-content: center;" aria-pressed="${isInWishlist(product.id)}">
                <svg viewBox="0 0 24 24" fill="${isInWishlist(product.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" width="18" height="18">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                <span>${getTranslation('ADD_TO_WISHLIST')}</span>
              </button>
            </div>
          </div>
        </div>
      `;

      // Quantity controls
      const qtyInput = elements.quickViewBody.querySelector('.qty-input');
      elements.quickViewBody.querySelector('.qty-minus')?.addEventListener('click', () => {
        qtyInput.value = Math.max(1, parseInt(qtyInput.value) - 1);
      });
      elements.quickViewBody.querySelector('.qty-plus')?.addEventListener('click', () => {
        qtyInput.value = Math.min(99, parseInt(qtyInput.value) + 1);
      });

      // Add to cart
      const addCartBtn = elements.quickViewBody.querySelector('.quick-view-add-cart');
      const newAddCartBtn = addCartBtn.cloneNode(true);
      addCartBtn.parentNode.replaceChild(newAddCartBtn, addCartBtn);
      newAddCartBtn.addEventListener('click', () => {
        const qty = parseInt(qtyInput.value, 10) || 1;
        for (let i = 0; i < qty; i++) {
          window.CombatArena?.addToCart?.(1);
        }
        window.CombatArena?.showToast?.(`${qty} article${qty > 1 ? 's' : ''} ajouté${qty > 1 ? 's' : ''} au panier`, 'success');
        closeModal(elements.quickViewModal);
      });

      // Wishlist toggle
      const wishlistBtn = elements.quickViewBody.querySelector('.quick-view-wishlist');
      const newWishlistBtn = wishlistBtn.cloneNode(true);
      wishlistBtn.parentNode.replaceChild(newWishlistBtn, wishlistBtn);
      newWishlistBtn.addEventListener('click', () => {
        toggleWishlist(productId);
        newWishlistBtn.classList.toggle('active', isInWishlist(productId));
        newWishlistBtn.setAttribute('aria-pressed', isInWishlist(productId));
        const svg = newWishlistBtn.querySelector('svg');
        if (svg) svg.setAttribute('fill', isInWishlist(productId) ? 'currentColor' : 'none');
      });
    }

    openModal(elements.quickViewModal);
  }

  /* ========================================
     MOBILE SIDEBAR
     ======================================== */
  function toggleMobileSidebar() {
    state.isSidebarOpen = !state.isSidebarOpen;

    if (!elements.sidebarOverlay) {
      elements.sidebarOverlay = document.createElement('div');
      elements.sidebarOverlay.className = 'sidebar-overlay';
      document.body.appendChild(elements.sidebarOverlay);

      elements.sidebarOverlay.addEventListener('click', () => {
        state.isSidebarOpen = false;
        elements.productsSidebar.classList.remove('open');
        elements.sidebarOverlay.classList.remove('open');
        elements.mobileFilterToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    }

    elements.productsSidebar.classList.toggle('open', state.isSidebarOpen);
    elements.sidebarOverlay.classList.toggle('open', state.isSidebarOpen);
    elements.mobileFilterToggle.setAttribute('aria-expanded', state.isSidebarOpen);
    document.body.style.overflow = state.isSidebarOpen ? 'hidden' : '';
  }

  function toggleDesktopSidebar() {
    elements.productsSidebar.classList.toggle('collapsed');
    const isCollapsed = elements.productsSidebar.classList.contains('collapsed');
    elements.sidebarToggle.setAttribute('aria-expanded', !isCollapsed);
    elements.sidebarToggle.querySelector('svg').style.transform = isCollapsed ? 'rotate(180deg)' : 'rotate(0deg)';
  }

  /* ========================================
     KEYBOARD & RESIZE HANDLERS
     ======================================== */
  function handleKeydown(e) {
    if (e.key === 'Escape') {
      if (state.isSidebarOpen) {
        toggleMobileSidebar();
      }
      if (elements.quickViewModal && !elements.quickViewModal.hidden) {
        closeModal(elements.quickViewModal);
      }
    }
  }

  function handleResize() {
    // Close mobile sidebar on desktop
    if (window.innerWidth > 1024 && state.isSidebarOpen) {
      state.isSidebarOpen = false;
      elements.productsSidebar.classList.remove('open');
      if (elements.sidebarOverlay) elements.sidebarOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  /* ========================================
     MODAL HELPERS
     ======================================== */
  function openModal(modal) {
    if (!modal) return;
    modal.hidden = false;
    modal.offsetHeight; // Force reflow
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';

    const focusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    focusable?.focus();

    document.addEventListener('keydown', trapFocus);
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('open');
    setTimeout(() => {
      modal.hidden = true;
      document.body.style.overflow = '';
    }, 300);
    document.removeEventListener('keydown', trapFocus);
  }

  function trapFocus(e) {
    if (e.key !== 'Tab') return;

    const modal = document.querySelector('.modal-overlay.open .modal');
    if (!modal) return;

    const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ========================================
     START
     ======================================== */
  init();

  // Expose for debugging
  window.CombatArenaProducts = {
    state,
    applyFilters,
    renderProducts,
    openQuickViewModal
  };

})();