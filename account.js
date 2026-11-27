/* ========================================
   COMBAT ARENA MAROC - ACCOUNT PAGE FUNCTIONALITY
   Tab Navigation, Modals, Forms, Data Management
   ======================================== */

(function() {
  'use strict';

  /* ========================================
     STATE & CONFIGURATION
     ======================================== */
  const state = {
    activeTab: 'overview',
    user: {
      id: 'user_001',
      firstName: 'Ahmed',
      lastName: 'Al-Fassi',
      email: 'ahmed.fassi@email.ma',
      phone: '+212 6 12 34 56 78',
      birthDate: '1995-03-15',
      gender: 'male',
      newsletter: true,
      sms: false,
      tier: 'GOLD',
      spent: 18450,
      ordersCount: 12,
      wishlistCount: 7,
      addressesCount: 3,
      twoFAEnabled: false
    },
    addresses: [
      {
        id: 'addr_1',
        type: 'both',
        label: 'Domicile',
        firstName: 'Ahmed',
        lastName: 'Al-Fassi',
        company: '',
        line1: '45 Rue Ibn Sina',
        line2: 'Appt 3B, Résidence Les Palmiers',
        city: 'Casablanca',
        region: 'casa-settat',
        postalCode: '20000',
        phone: '+212 6 12 34 56 78',
        isDefault: true
      },
      {
        id: 'addr_2',
        type: 'shipping',
        label: 'Bureau',
        firstName: 'Ahmed',
        lastName: 'Al-Fassi',
        company: 'Tech Solutions SARL',
        line1: '120 Bd Zerktouni',
        line2: 'Étage 5, Bureau 502',
        city: 'Casablanca',
        region: 'casa-settat',
        postalCode: '20100',
        phone: '+212 5 22 00 00 00',
        isDefault: false
      },
      {
        id: 'addr_3',
        type: 'billing',
        label: 'Domicile Parents',
        firstName: 'Ahmed',
        lastName: 'Al-Fassi',
        company: '',
        line1: '12 Avenue Hassan II',
        line2: '',
        city: 'Rabat',
        region: 'rabat-sale-kenitra',
        postalCode: '10000',
        phone: '+212 5 37 00 00 00',
        isDefault: false
      }
    ],
    orders: [
      {
        id: 'ORD-2025-001234',
        date: '2025-01-15',
        status: 'delivered',
        items: [
          { id: 1, name: 'Gants MMA Pro Fight', discipline: 'MMA', price: 899, qty: 1, image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=200&h=200&fit=crop' },
          { id: 2, name: 'Protège-tibias Muay Thai Elite', discipline: 'MUAY THAI', price: 649, qty: 1, image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=200&h=200&fit=crop' }
        ],
        subtotal: 1548,
        shipping: 0,
        discount: 154,
        total: 1394,
        address: 'addr_1',
        tracking: 'TN123456789MA'
      },
      {
        id: 'ORD-2025-001189',
        date: '2025-01-08',
        status: 'shipped',
        items: [
          { id: 3, name: 'Gants Boxe 16oz Competition', discipline: 'BOXE', price: 799, qty: 2, image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=200&h=200&fit=crop' }
        ],
        subtotal: 1598,
        shipping: 50,
        discount: 0,
        total: 1648,
        address: 'addr_2',
        tracking: 'TN987654321MA'
      },
      {
        id: 'ORD-2024-012456',
        date: '2024-12-20',
        status: 'delivered',
        items: [
          { id: 4, name: 'Kimono JJB Compétition', discipline: 'JIU-JITSU', price: 1299, qty: 1, image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=200&h=200&fit=crop' },
          { id: 6, name: 'Bandages Boxe 4.5m Lot de 2', discipline: 'BOXE', price: 149, qty: 2, image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=200&h=200&fit=crop' },
          { id: 7, name: 'Protège-dents Gel Fit', discipline: 'TOUTES', price: 199, qty: 1, image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=200&h=200&fit=crop' }
        ],
        subtotal: 1796,
        shipping: 0,
        discount: 180,
        total: 1616,
        address: 'addr_1',
        tracking: 'TN456789123MA'
      },
      {
        id: 'ORD-2024-011789',
        date: '2024-11-28',
        status: 'delivered',
        items: [
          { id: 5, name: 'Sac de Frappe 120cm', discipline: 'ENTRAÎNEMENT', price: 1499, qty: 1, image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=200&h=200&fit=crop' }
        ],
        subtotal: 1499,
        shipping: 100,
        discount: 0,
        total: 1599,
        address: 'addr_1',
        tracking: 'TN789123456MA'
      },
      {
        id: 'ORD-2024-010456',
        date: '2024-10-15',
        status: 'delivered',
        items: [
          { id: 8, name: 'Short MMA Fight Short', discipline: 'MMA', price: 349, qty: 2, image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=200&h=200&fit=crop' }
        ],
        subtotal: 698,
        shipping: 0,
        discount: 70,
        total: 628,
        address: 'addr_1',
        tracking: 'TN321654987MA'
      }
    ],
    wishlist: [
      { id: 1, name: 'Gants MMA Pro Fight', discipline: 'MMA', price: 899, originalPrice: 1199, badge: 'sale', image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=400&fit=crop', addedAt: '2025-01-10' },
      { id: 2, name: 'Protège-tibias Muay Thai Elite', discipline: 'MUAY THAI', price: 649, originalPrice: null, badge: 'bestseller', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop', addedAt: '2025-01-05' },
      { id: 3, name: 'Kimono JJB Compétition', discipline: 'JIU-JITSU', price: 1299, originalPrice: null, badge: 'new', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=400&fit=crop', addedAt: '2025-01-12' },
      { id: 5, name: 'Sac de Frappe 120cm', discipline: 'ENTRAÎNEMENT', price: 1499, originalPrice: 1899, badge: 'sale', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=400&fit=crop', addedAt: '2024-12-28' },
      { id: 7, name: 'Protège-dents Gel Fit', discipline: 'TOUTES', price: 199, originalPrice: null, badge: 'new', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop', addedAt: '2025-01-14' },
      { id: 9, name: 'Casque Boxe Pro', discipline: 'BOXE', price: 599, originalPrice: 749, badge: 'sale', image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=400&fit=crop', addedAt: '2025-01-02' },
      { id: 10, name: 'Corde à Sauter Vitesse', discipline: 'ENTRAÎNEMENT', price: 149, originalPrice: 199, badge: 'sale', image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=400&fit=crop', addedAt: '2024-12-20' }
    ],
    notifications: [
      { id: 'notif_1', type: 'order', title: 'Commande expédiée', message: 'Votre commande ORD-2025-001189 a été expédiée. Suivi: TN987654321MA', time: '2025-01-10T14:30:00', read: false },
      { id: 'notif_2', type: 'promo', title: 'Promotion exclusive GOLD', message: 'Profitez de -15% supplémentaires sur la collection Muay Thai jusqu\'au 31 janvier', time: '2025-01-09T09:00:00', read: false },
      { id: 'notif_3', type: 'order', title: 'Commande livrée', message: 'Votre commande ORD-2025-001234 a été livrée avec succès', time: '2025-01-08T16:45:00', read: true },
      { id: 'notif_4', type: 'system', title: 'Nouveau programme de fidélité', message: 'Découvrez les nouveaux avantages du statut PLATINUM', time: '2025-01-05T10:00:00', read: true },
      { id: 'notif_5', type: 'promo', title: 'Soldes d\'hiver', message: 'Jusqu\'à -50% sur une sélection d\'équipements de combat', time: '2025-01-03T08:00:00', read: true },
      { id: 'notif_6', type: 'order', title: 'Confirmation de commande', message: 'Votre commande ORD-2025-001189 a été confirmée', time: '2025-01-08T10:15:00', read: true },
      { id: 'notif_7', type: 'system', title: 'Mise à jour des CGV', message: 'Nos conditions générales de vente ont été mises à jour', time: '2024-12-20T12:00:00', read: true }
    ],
    sessions: [
      { id: 'sess_1', device: 'Chrome sur Windows', location: 'Casablanca, MA', current: true, lastActive: '2025-01-15T10:30:00' },
      { id: 'sess_2', device: 'Safari sur iPhone', location: 'Casablanca, MA', current: false, lastActive: '2025-01-14T22:15:00' },
      { id: 'sess_3', device: 'Firefox sur MacBook', location: 'Rabat, MA', current: false, lastActive: '2025-01-10T09:00:00' }
    ],
    emailPrefs: [
      { key: 'orders', title: 'Confirmations de commande', desc: 'Recevez un email à chaque commande', enabled: true },
      { key: 'shipping', title: 'Notifications d\'expédition', desc: 'Suivi de livraison et mise à jour de statut', enabled: true },
      { key: 'promos', title: 'Offres et promotions', desc: 'Codes promo exclusifs et ventes flash', enabled: true },
      { key: 'newsletter', title: 'Newsletter hebdomadaire', desc: 'Actualités, conseils d\'entraînement, nouveautés', enabled: true },
      { key: 'security', title: 'Alertes de sécurité', desc: 'Connexions suspectes, changements de mot de passe', enabled: true },
      { key: 'wishlist', title: 'Rappels liste d\'envies', desc: 'Alertes de baisse de prix sur vos favoris', enabled: false }
    ],
    editingAddressId: null,
    viewingOrderId: null,
    notificationFilter: 'all',
    orderStatusFilter: 'all',
    orderSort: 'date-desc',
    wishlistSort: 'date-desc'
  };

  /* ========================================
     DOM ELEMENTS CACHE
     ======================================== */
  const elements = {};

  function cacheElements() {
    // Tab Navigation
    elements.tabPanels = document.querySelectorAll('.account-tab-panel');
    elements.navLinks = document.querySelectorAll('.account-nav-link');
    elements.mobileSidebarToggle = document.querySelector('.mobile-sidebar-toggle');

    // Profile
    elements.profileName = document.getElementById('profileName');
    elements.profileEmail = document.getElementById('profileEmail');
    elements.profileTier = document.getElementById('profileTier');
    elements.editProfileBtn = document.getElementById('editProfileBtn');

    // Stats
    elements.totalOrders = document.getElementById('totalOrders');
    elements.totalSpent = document.getElementById('totalSpent');
    elements.wishlistCount = document.getElementById('wishlistCount');
    elements.addressesCount = document.getElementById('addressesCount');
    elements.ordersBadge = document.getElementById('ordersBadge');
    elements.wishlistBadge = document.getElementById('wishlistBadge');

    // Recent Orders
    elements.recentOrdersList = document.getElementById('recentOrdersList');

    // Orders
    elements.ordersList = document.getElementById('ordersList');
    elements.ordersPagination = document.getElementById('ordersPagination');
    elements.orderStatusFilter = document.getElementById('orderStatusFilter');
    elements.orderSort = document.getElementById('orderSort');

    // Addresses
    elements.addressesGrid = document.getElementById('addressesGrid');
    elements.addAddressBtn = document.getElementById('addAddressBtn');

    // Wishlist
    elements.wishlistGrid = document.getElementById('wishlistGrid');
    elements.wishlistEmpty = document.getElementById('wishlistEmpty');
    elements.wishlistSort = document.getElementById('wishlistSort');
    elements.clearWishlistBtn = document.getElementById('clearWishlistBtn');

    // Security
    elements.passwordForm = document.getElementById('passwordForm');
    elements.currentPassword = document.getElementById('currentPassword');
    elements.newPassword = document.getElementById('newPassword');
    elements.confirmPassword = document.getElementById('confirmPassword');
    elements.passwordStrength = document.getElementById('passwordStrength');
    elements.strengthFill = document.getElementById('strengthFill');
    elements.strengthText = document.getElementById('strengthText');
    elements.enable2faBtn = document.getElementById('enable2faBtn');
    elements.sessionsList = document.getElementById('sessionsList');
    elements.revokeAllSessions = document.getElementById('revokeAllSessions');
    elements.emailPrefs = document.getElementById('emailPrefs');

    // Notifications
    elements.notificationsList = document.getElementById('notificationsList');
    elements.notificationsPagination = document.getElementById('notificationsPagination');
    elements.notificationFilters = document.querySelectorAll('.filter-chip');
    elements.markAllReadBtn = document.getElementById('markAllReadBtn');

    // Modals
    elements.editProfileModal = document.getElementById('editProfileModal');
    elements.addressModal = document.getElementById('addressModal');
    elements.orderDetailModal = document.getElementById('orderDetailModal');
    elements.enable2faModal = document.getElementById('enable2faModal');
    elements.deleteAddressModal = document.getElementById('deleteAddressModal');

    // Edit Profile Modal
    elements.closeEditProfileModal = document.getElementById('closeEditProfileModal');
    elements.cancelEditProfile = document.getElementById('cancelEditProfile');
    elements.saveEditProfile = document.getElementById('saveEditProfile');
    elements.editProfileForm = document.getElementById('editProfileForm');

    // Address Modal
    elements.closeAddressModal = document.getElementById('closeAddressModal');
    elements.cancelAddress = document.getElementById('cancelAddress');
    elements.saveAddress = document.getElementById('saveAddress');
    elements.addressForm = document.getElementById('addressForm');
    elements.addressModalTitle = document.getElementById('addressModalTitle');
    elements.addressId = document.getElementById('addressId');

    // Order Detail Modal
    elements.closeOrderDetailModal = document.getElementById('closeOrderDetailModal');
    elements.orderDetailNumber = document.getElementById('orderDetailNumber');
    elements.orderDetailBody = document.getElementById('orderDetailBody');

    // 2FA Modal
    elements.closeEnable2faModal = document.getElementById('closeEnable2faModal');
    elements.cancelEnable2fa = document.getElementById('cancelEnable2fa');
    elements.confirmEnable2fa = document.getElementById('confirmEnable2fa');
    elements.twofaMethodTabs = document.querySelectorAll('.2fa-method-tab');
    elements.twofaMethodContents = document.querySelectorAll('.2fa-method-content');
    elements.twofaQrCode = document.getElementById('2faQrCode');
    elements.twofaManualKey = document.getElementById('2faManualKey');
    elements.copy2faKey = document.getElementById('copy2faKey');
    elements.twofaVerifyCode = document.getElementById('2faVerifyCode');
    elements.twofaPhoneNumber = document.getElementById('2faPhoneNumber');
    elements.send2faSms = document.getElementById('send2faSms');
    elements.twofaSmsVerifyGroup = document.getElementById('2faSmsVerifyGroup');
    elements.twofaSmsCode = document.getElementById('2faSmsCode');

    // Delete Address Modal
    elements.closeDeleteAddressModal = document.getElementById('closeDeleteAddressModal');
    elements.cancelDeleteAddress = document.getElementById('cancelDeleteAddress');
    elements.confirmDeleteAddress = document.getElementById('confirmDeleteAddress');
    elements.deleteAddressPreview = document.getElementById('deleteAddressPreview');

    // Password toggles
    elements.passwordToggles = document.querySelectorAll('.password-toggle');

    // Logout
    elements.logoutBtn = document.getElementById('logoutBtn');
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

  function formatDate(dateStr) {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar-MA' : 'fr-MA', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    }).format(date);
  }

  function formatDateTime(dateStr) {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar-MA' : 'fr-MA', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  }

  function getStatusLabel(status) {
    const labels = {
      ar: {
        pending: 'En attente',
        confirmed: 'Confirmée',
        shipped: 'Expédiée',
        delivered: 'Livrée',
        cancelled: 'Annulée',
        returned: 'Retournée'
      },
      fr: {
        pending: 'En attente',
        confirmed: 'Confirmée',
        shipped: 'Expédiée',
        delivered: 'Livrée',
        cancelled: 'Annulée',
        returned: 'Retournée'
      }
    };
    return labels[state.lang]?.[status] || labels.fr[status] || status;
  }

  function getAddressTypeLabel(type) {
    const labels = {
      ar: { shipping: 'Livraison', billing: 'Facturation', both: 'Les deux' },
      fr: { shipping: 'Livraison', billing: 'Facturation', both: 'Les deux' }
    };
    return labels[state.lang]?.[type] || labels.fr[type] || type;
  }

  function getRegionLabel(region) {
    const regions = {
      'casa-settat': 'Casablanca-Settat',
      'rabat-sale-kenitra': 'Rabat-Salé-Kénitra',
      'marrakech-safi': 'Marrakech-Safi',
      'tanger-tetouan-alhoceima': 'Tanger-Tétouan-Al Hoceïma',
      'fes-meknes': 'Fès-Meknès',
      'souss-massa': 'Souss-Massa',
      'oriental': 'Oriental',
      'beni-mellal-khenifra': 'Béni Mellal-Khénifra',
      'draa-tafilalet': 'Drâa-Tafilalet',
      'guelmim-oued-noun': 'Guelmim-Oued Noun',
      'laayoune-sakia': 'Laâyoune-Sakia El Hamra',
      'dakhla-oued-eddahab': 'Dakhla-Oued Ed-Dahab'
    };
    return regions[region] || region;
  }

  function getNotificationTypeIcon(type) {
    const icons = {
      order: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/></svg>',
      promo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
      system: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
    };
    return icons[type] || icons.system;
  }

  function getDeviceIcon(device) {
    if (device.includes('iPhone') || device.includes('Android')) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>';
    }
    if (device.includes('MacBook') || device.includes('Mac')) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>';
  }

  /* ========================================
     TAB NAVIGATION
     ======================================== */
  function initTabNavigation() {
    elements.navLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const tab = this.dataset.tab;
        switchTab(tab);
      });
    });

    // Mobile sidebar toggle
    if (elements.mobileSidebarToggle) {
      elements.mobileSidebarToggle.addEventListener('click', toggleMobileSidebar);
    }

    // Quick action buttons on dashboard
    $$('.quick-action[data-tab]').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        const tab = this.dataset.tab;
        switchTab(tab);
        // Close mobile sidebar if open
        const sidebar = document.querySelector('.account-sidebar');
        if (sidebar) sidebar.classList.remove('open');
      });
    });
  }

  function switchTab(tabId) {
    // Update nav links
    elements.navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.tab === tabId);
    });

    // Update panels
    elements.tabPanels.forEach(panel => {
      panel.classList.toggle('active', panel.id === tabId);
    });

    state.activeTab = tabId;

    // Load tab-specific data
    loadTabData(tabId);
  }

  function loadTabData(tabId) {
    switch (tabId) {
      case 'overview':
        renderRecentOrders();
        break;
      case 'orders':
        renderOrders();
        break;
      case 'addresses':
        renderAddresses();
        break;
      case 'wishlist':
        renderWishlist();
        break;
      case 'security':
        renderSessions();
        renderEmailPrefs();
        break;
      case 'notifications':
        renderNotifications();
        break;
    }
  }

  function toggleMobileSidebar() {
    const sidebar = document.querySelector('.account-sidebar');
    if (sidebar) {
      sidebar.classList.toggle('open');
    }
  }

  /* ========================================
     PROFILE RENDERING
     ======================================== */
  function renderProfile() {
    if (elements.profileName) {
      elements.profileName.textContent = `${state.user.firstName} ${state.user.lastName}`;
    }
    if (elements.profileEmail) {
      elements.profileEmail.textContent = state.user.email;
    }
    if (elements.profileTier) {
      const tierSpan = elements.profileTier.querySelector('span');
      if (tierSpan) tierSpan.textContent = state.user.tier;
    }

    // Stats
    if (elements.totalOrders) elements.totalOrders.textContent = formatNumber(state.user.ordersCount);
    if (elements.totalSpent) elements.totalSpent.textContent = formatNumber(state.user.spent);
    if (elements.wishlistCount) elements.wishlistCount.textContent = formatNumber(state.user.wishlistCount);
    if (elements.addressesCount) elements.addressesCount.textContent = formatNumber(state.user.addressesCount);
    if (elements.ordersBadge) elements.ordersBadge.textContent = formatNumber(state.orders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled').length);
    if (elements.wishlistBadge) elements.wishlistBadge.textContent = formatNumber(state.wishlist.length);
  }

  /* ========================================
     RECENT ORDERS (Dashboard)
     ======================================== */
  function renderRecentOrders() {
    if (!elements.recentOrdersList) return;

    const recentOrders = state.orders.slice(0, 3);
    elements.recentOrdersList.innerHTML = recentOrders.map(order => `
      <article class="recent-order-item">
        <div class="recent-order-image">
          <img src="${order.items[0].image}" alt="${order.items[0].name}" loading="lazy">
        </div>
        <div class="recent-order-info">
          <h4 class="recent-order-name">${order.items[0].name}${order.items.length > 1 ? ` + ${order.items.length - 1} autre${order.items.length > 2 ? 's' : ''}` : ''}</h4>
          <div class="recent-order-meta">
            <span class="recent-order-status status-${order.status}">${getStatusLabel(order.status)}</span>
            <span>${formatDate(order.date)}</span>
            <span>${order.id}</span>
          </div>
        </div>
        <div class="recent-order-price">${formatCurrency(order.total)}</div>
      </article>
    `).join('');
  }

  /* ========================================
     ORDERS TAB
     ======================================== */
  function initOrdersTab() {
    if (elements.orderStatusFilter) {
      elements.orderStatusFilter.addEventListener('change', function() {
        state.orderStatusFilter = this.value;
        renderOrders();
      });
    }

    if (elements.orderSort) {
      elements.orderSort.addEventListener('change', function() {
        state.orderSort = this.value;
        renderOrders();
      });
    }
  }

  function getFilteredOrders() {
    let filtered = [...state.orders];

    // Filter by status
    if (state.orderStatusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === state.orderStatusFilter);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (state.orderSort) {
        case 'date-desc':
          return new Date(b.date) - new Date(a.date);
        case 'date-asc':
          return new Date(a.date) - new Date(b.date);
        case 'amount-desc':
          return b.total - a.total;
        case 'amount-asc':
          return a.total - b.total;
        default:
          return 0;
      }
    });

    return filtered;
  }

  function renderOrders() {
    if (!elements.ordersList) return;

    const filteredOrders = getFilteredOrders();
    const pageSize = 5;
    const totalPages = Math.ceil(filteredOrders.length / pageSize);
    const currentPage = state.ordersCurrentPage || 1;
    const start = (currentPage - 1) * pageSize;
    const pageOrders = filteredOrders.slice(start, start + pageSize);

    elements.ordersList.innerHTML = pageOrders.map(order => `
      <article class="order-card" data-order-id="${order.id}">
        <div class="order-header">
          <div>
            <div class="order-number">${order.id} <span>• ${formatDate(order.date)}</span></div>
          </div>
          <div style="display: flex; align-items: center; gap: var(--space-md);">
            <span class="order-date">${formatDate(order.date)}</span>
            <span class="order-status status-${order.status}">${getStatusLabel(order.status)}</span>
          </div>
        </div>
        <div class="order-items-preview">
          ${order.items.map(item => `
            <div class="order-item-preview">
              <div class="order-item-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
              </div>
              <span class="order-item-name">${item.name}</span>
              <span class="order-item-qty">Qté: ${item.qty}</span>
            </div>
          `).join('')}
        </div>
        <div class="order-footer">
          <div class="order-total">
            <span class="order-total-label">Total</span>
            <span class="order-total-amount">${formatCurrency(order.total)}</span>
          </div>
          <div class="order-actions">
            <button class="btn btn-outline btn-sm view-order-btn" data-order-id="${order.id}">Détails</button>
            ${order.status === 'delivered' ? `
              <button class="btn btn-secondary btn-sm reorder-btn" data-order-id="${order.id}">Recommander</button>
            ` : ''}
            ${order.tracking ? `
              <a href="tracking.html?tracking=${order.tracking}" class="btn btn-primary btn-sm" target="_blank">Suivre</a>
            ` : ''}
          </div>
        </div>
      </article>
    `).join('');

    // Add event listeners
    $$('.view-order-btn', elements.ordersList).forEach(btn => {
      btn.addEventListener('click', function() {
        openOrderDetailModal(this.dataset.orderId);
      });
    });

    $$('.reorder-btn', elements.ordersList).forEach(btn => {
      btn.addEventListener('click', function() {
        reorderItems(this.dataset.orderId);
      });
    });

    // Render pagination
    renderOrdersPagination(totalPages, currentPage);
  }

  function renderOrdersPagination(totalPages, currentPage) {
    if (!elements.ordersPagination) return;

    if (totalPages <= 1) {
      elements.ordersPagination.innerHTML = '';
      return;
    }

    let html = '';

    // Previous
    html += `<button class="pagination-btn" ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 18l-6-6 6-6"/></svg></button>`;

    // Page numbers
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage + 1 < maxVisible) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    if (startPage > 1) {
      html += `<button class="pagination-btn" data-page="1">1</button>`;
      if (startPage > 2) {
        html += `<span class="pagination-ellipsis">...</span>`;
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      html += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        html += `<span class="pagination-ellipsis">...</span>`;
      }
      html += `<button class="pagination-btn" data-page="${totalPages}">${totalPages}</button>`;
    }

    // Next
    html += `<button class="pagination-btn" ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 18l6-6-6-6"/></svg></button>`;

    elements.ordersPagination.innerHTML = html;

    // Add click handlers
    $$('.pagination-btn', elements.ordersPagination).forEach(btn => {
      btn.addEventListener('click', function() {
        if (!this.disabled) {
          state.ordersCurrentPage = parseInt(this.dataset.page, 10);
          renderOrders();
        }
      });
    });
  }

  function openOrderDetailModal(orderId) {
    const order = state.orders.find(o => o.id === orderId);
    if (!order) return;

    state.viewingOrderId = orderId;

    if (elements.orderDetailNumber) {
      elements.orderDetailNumber.textContent = orderId;
    }

    if (elements.orderDetailBody) {
      const address = state.addresses.find(a => a.id === order.address);
      elements.orderDetailBody.innerHTML = `
        <div class="order-detail-header">
          <div class="order-detail-status">
            <span class="order-number">${orderId}</span>
            <span class="order-status status-${order.status}">${getStatusLabel(order.status)}</span>
            <span style="color: var(--ufc-gray); font-size: 0.85rem;">${formatDate(order.date)}</span>
          </div>
          <div class="order-detail-progress">
            <div class="progress-step ${['pending', 'confirmed', 'shipped', 'delivered'].includes(order.status) ? 'completed' : ''} ${order.status === 'pending' ? 'active' : ''}">
              <div class="progress-circle"></div>
              <span class="progress-label">Commandée</span>
            </div>
            <div class="progress-step ${['confirmed', 'shipped', 'delivered'].includes(order.status) ? 'completed' : ''} ${order.status === 'confirmed' ? 'active' : ''}">
              <div class="progress-circle"></div>
              <span class="progress-label">Confirmée</span>
            </div>
            <div class="progress-step ${['shipped', 'delivered'].includes(order.status) ? 'completed' : ''} ${order.status === 'shipped' ? 'active' : ''}">
              <div class="progress-circle"></div>
              <span class="progress-label">Expédiée</span>
            </div>
            <div class="progress-step ${order.status === 'delivered' ? 'completed active' : ''}">
              <div class="progress-circle"></div>
              <span class="progress-label">Livrée</span>
            </div>
          </div>
        </div>

        <div class="order-detail-items">
          ${order.items.map(item => `
            <div class="order-detail-item">
              <div class="order-detail-item-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
              </div>
              <div class="order-detail-item-info">
                <h4 class="order-detail-item-name">${item.name}</h4>
                <div class="order-detail-item-meta">
                  <span>Discipline: ${item.discipline}</span>
                  <span>Qté: ${item.qty}</span>
                  <span>Prix unitaire: ${formatCurrency(item.price)}</span>
                </div>
              </div>
              <div class="order-detail-item-price">${formatCurrency(item.price * item.qty)}</div>
            </div>
          `).join('')}
        </div>

        <div class="order-detail-summary">
          <div class="summary-row">
            <span>Sous-total (${order.items.reduce((sum, i) => sum + i.qty, 0)} articles)</span>
            <span>${formatCurrency(order.subtotal)}</span>
          </div>
          ${order.discount > 0 ? `
            <div class="summary-row" style="color: #10b981;">
              <span>Remise</span>
              <span>-${formatCurrency(order.discount)}</span>
            </div>
          ` : ''}
          <div class="summary-row">
            <span>Livraison</span>
            <span>${order.shipping === 0 ? 'Gratuite' : formatCurrency(order.shipping)}</span>
          </div>
          <div class="summary-row total">
            <span>Total payé</span>
            <span>${formatCurrency(order.total)}</span>
          </div>
        </div>

        <div class="order-detail-address">
          <h4>Adresse de livraison</h4>
          <div class="address-preview-detail">
            ${address ? `
              ${address.firstName} ${address.lastName}
              ${address.company ? '\n' + address.company : ''}
              ${address.line1}
              ${address.line2 ? '\n' + address.line2 : ''}
              ${address.postalCode} ${address.city}
              ${getRegionLabel(address.region)}, Maroc
              Tel: ${address.phone}
            ` : 'Adresse non trouvée'}
          </div>
          ${order.tracking ? `
            <div style="margin-top: var(--space-md); padding: var(--space-md); background: rgba(59, 130, 246, 0.1); border: 1px solid #3b82f6; border-radius: var(--radius-md);">
              <strong>Numéro de suivi: </strong> ${order.tracking}
              <br><a href="tracking.html?tracking=${order.tracking}" target="_blank" style="color: #3b82f6; font-size: 0.85rem;">Suivre le colis</a>
            </div>
          ` : ''}
        </div>
      `;
    }

    openModal(elements.orderDetailModal);
  }

  function reorderItems(orderId) {
    const order = state.orders.find(o => o.id === orderId);
    if (!order) return;

    let totalQty = 0;
    order.items.forEach(item => {
      window.CombatArena.addToCart(item.qty);
      totalQty += item.qty;
    });

    window.CombatArena.showToast(`${totalQty} article${totalQty > 1 ? 's' : ''} ajouté${totalQty > 1 ? 's' : ''} au panier`, 'success');
  }

  /* ========================================
     ADDRESSES TAB
     ======================================== */
  function initAddressesTab() {
    if (elements.addAddressBtn) {
      elements.addAddressBtn.addEventListener('click', () => openAddressModal());
    }
  }

  function renderAddresses() {
    if (!elements.addressesGrid) return;

    elements.addressesGrid.innerHTML = state.addresses.map(address => `
      <article class="address-card ${address.isDefault ? 'default' : ''}" data-address-id="${address.id}">
        <span class="address-type-badge ${address.type}">${getAddressTypeLabel(address.type)}</span>
        <h3 class="address-name">${address.firstName} ${address.lastName}</h3>
        ${address.company ? `<p class="address-company">${address.company}</p>` : ''}
        <div class="address-lines">
          ${address.line1}
          ${address.line2 ? '<br>' + address.line2 : ''}
        </div>
        <p class="address-city-region">${address.postalCode} ${address.city}, ${getRegionLabel(address.region)}</p>
        <p class="address-phone">${address.phone}</p>
        ${address.isDefault ? `<span class="address-default-badge">Adresse par défaut</span>` : ''}
        <div class="address-actions">
          <button class="btn btn-outline btn-sm edit-address-btn" data-address-id="${address.id}">Modifier</button>
          <button class="btn btn-secondary btn-sm delete-address-btn" data-address-id="${address.id}" ${address.isDefault ? 'disabled' : ''}>Supprimer</button>
        </div>
      </article>
    `).join('');

    // Add event listeners
    $$('.edit-address-btn', elements.addressesGrid).forEach(btn => {
      btn.addEventListener('click', function() {
        openAddressModal(this.dataset.addressId);
      });
    });

    $$('.delete-address-btn', elements.addressesGrid).forEach(btn => {
      btn.addEventListener('click', function() {
        openDeleteAddressModal(this.dataset.addressId);
      });
    });
  }

  function openAddressModal(addressId = null) {
    const isEdit = addressId !== null;
    const address = isEdit ? state.addresses.find(a => a.id === addressId) : null;

    if (elements.addressModalTitle) {
      elements.addressModalTitle.textContent = isEdit ? 'Modifier l\'adresse' : 'Ajouter une adresse';
    }

    if (elements.addressId) {
      elements.addressId.value = addressId || '';
    }

    // Reset form
    if (elements.addressForm) {
      elements.addressForm.reset();
    }

    if (isEdit && address) {
      $('#addressType').value = address.type;
      $('#addressLabel').value = address.label;
      $('#addressFirstName').value = address.firstName;
      $('#addressLastName').value = address.lastName;
      $('#addressCompany').value = address.company || '';
      $('#addressLine1').value = address.line1;
      $('#addressLine2').value = address.line2 || '';
      $('#addressCity').value = address.city;
      $('#addressRegion').value = address.region;
      $('#addressPostalCode').value = address.postalCode;
      $('#addressPhone').value = address.phone;
      $('#addressDefault').checked = address.isDefault;
    } else {
      // Pre-fill with user info for new address
      $('#addressFirstName').value = state.user.firstName;
      $('#addressLastName').value = state.user.lastName;
      $('#addressPhone').value = state.user.phone;
    }

    openModal(elements.addressModal);
  }

  function saveAddress() {
    const formData = new FormData(elements.addressForm);
    const addressId = formData.get('id');
    const isEdit = !!addressId;

    const address = {
      id: addressId || 'addr_' + Date.now(),
      type: formData.get('type'),
      label: formData.get('label'),
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      company: formData.get('company'),
      line1: formData.get('line1'),
      line2: formData.get('line2'),
      city: formData.get('city'),
      region: formData.get('region'),
      postalCode: formData.get('postalCode'),
      phone: formData.get('phone'),
      isDefault: formData.get('isDefault') === 'on'
    };

    // Handle default address
    if (address.isDefault) {
      state.addresses.forEach(a => a.isDefault = false);
    }

    if (isEdit) {
      const index = state.addresses.findIndex(a => a.id === addressId);
      if (index !== -1) {
        state.addresses[index] = address;
      }
    } else {
      state.addresses.push(address);
      state.user.addressesCount = state.addresses.length;
    }

    // Save to localStorage
    localStorage.setItem('combatArenaAddresses', JSON.stringify(state.addresses));

    renderAddresses();
    renderProfile();
    closeModal(elements.addressModal);
    window.CombatArena.showToast(isEdit ? 'Adresse modifiée' : 'Adresse ajoutée', 'success');
  }

  function openDeleteAddressModal(addressId) {
    const address = state.addresses.find(a => a.id === addressId);
    if (!address) return;

    state.deletingAddressId = addressId;

    if (elements.deleteAddressPreview) {
      elements.deleteAddressPreview.textContent = `
${address.firstName} ${address.lastName}
${address.company ? '\n' + address.company : ''}
${address.line1}
${address.line2 ? '\n' + address.line2 : ''}
${address.postalCode} ${address.city}, ${getRegionLabel(address.region)}
Tel: ${address.phone}
      `.trim();
    }

    openModal(elements.deleteAddressModal);
  }

  function deleteAddress() {
    if (!state.deletingAddressId) return;

    state.addresses = state.addresses.filter(a => a.id !== state.deletingAddressId);
    state.user.addressesCount = state.addresses.length;

    localStorage.setItem('combatArenaAddresses', JSON.stringify(state.addresses));

    renderAddresses();
    renderProfile();
    closeModal(elements.deleteAddressModal);
    window.CombatArena.showToast('Adresse supprimée', 'success');

    state.deletingAddressId = null;
  }

  /* ========================================
     WISHLIST TAB
     ======================================== */
  function initWishlistTab() {
    if (elements.wishlistSort) {
      elements.wishlistSort.addEventListener('change', function() {
        state.wishlistSort = this.value;
        renderWishlist();
      });
    }

    if (elements.clearWishlistBtn) {
      elements.clearWishlistBtn.addEventListener('click', clearWishlist);
    }
  }

  function getSortedWishlist() {
    let sorted = [...state.wishlist];

    switch (state.wishlistSort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'date-desc':
      default:
        sorted.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));
        break;
    }

    return sorted;
  }

  function renderWishlist() {
    if (!elements.wishlistGrid || !elements.wishlistEmpty) return;

    const sortedWishlist = getSortedWishlist();

    if (sortedWishlist.length === 0) {
      elements.wishlistGrid.innerHTML = '';
      elements.wishlistGrid.hidden = true;
      elements.wishlistEmpty.hidden = false;
      return;
    }

    elements.wishlistGrid.hidden = false;
    elements.wishlistEmpty.hidden = true;

    elements.wishlistGrid.innerHTML = sortedWishlist.map(item => `
      <article class="wishlist-item" data-product-id="${item.id}">
        <button class="wishlist-remove-btn" data-product-id="${item.id}" aria-label="Retirer des favoris">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
        ${item.badge ? `<span class="wishlist-item-badge badge-${item.badge}">${getBadgeText(item.badge)}</span>` : ''}
        <div class="wishlist-item-image">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
        </div>
        <div class="wishlist-item-info">
          <span class="wishlist-item-discipline">${item.discipline}</span>
          <h3 class="wishlist-item-name">${item.name}</h3>
          <div class="wishlist-item-price">
            <span class="wishlist-item-current">${formatCurrency(item.price)}</span>
            ${item.originalPrice ? `<span class="wishlist-item-original">${formatCurrency(item.originalPrice)}</span>` : ''}
          </div>
          <div class="wishlist-item-actions">
            <a href="product.html?id=${item.id}" class="btn btn-primary btn-sm">Voir le produit</a>
            <button class="btn btn-secondary btn-sm add-to-cart-wishlist" data-product-id="${item.id}">Ajouter au panier</button>
          </div>
        </div>
      </article>
    `).join('');

    // Add event listeners
    $$('.wishlist-remove-btn', elements.wishlistGrid).forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        removeFromWishlist(this.dataset.productId);
      });
    });

    $$('.add-to-cart-wishlist', elements.wishlistGrid).forEach(btn => {
      btn.addEventListener('click', function() {
        addToCartFromWishlist(this.dataset.productId);
      });
    });
  }

  function removeFromWishlist(productId) {
    state.wishlist = state.wishlist.filter(item => item.id !== parseInt(productId, 10));
    state.user.wishlistCount = state.wishlist.length;
    localStorage.setItem('combatArenaWishlist', JSON.stringify(state.wishlist));
    renderWishlist();
    renderProfile();
    window.CombatArena.showToast('Produit retiré des favoris', 'success');
  }

  function addToCartFromWishlist(productId) {
    const item = state.wishlist.find(i => i.id === parseInt(productId, 10));
    if (item) {
      window.CombatArena.addToCart(1);
      window.CombatArena.showToast(`${item.name} ajouté au panier`, 'success');
    }
  }

  function clearWishlist() {
    if (state.wishlist.length === 0) return;

    if (confirm('Voulez-vous vraiment vider votre liste d\'envies ?')) {
      state.wishlist = [];
      state.user.wishlistCount = 0;
      localStorage.setItem('combatArenaWishlist', JSON.stringify(state.wishlist));
      renderWishlist();
      renderProfile();
      window.CombatArena.showToast('Liste d\'envies vidée', 'success');
    }
  }

  /* ========================================
     SECURITY TAB
     ======================================== */
  function initSecurityTab() {
    // Password form
    if (elements.passwordForm) {
      elements.passwordForm.addEventListener('submit', handlePasswordChange);
    }

    // Password strength
    if (elements.newPassword) {
      elements.newPassword.addEventListener('input', updatePasswordStrength);
    }

    // Confirm password validation
    if (elements.confirmPassword) {
      elements.confirmPassword.addEventListener('input', validateConfirmPassword);
    }

    // Password toggles
    elements.passwordToggles.forEach(toggle => {
      toggle.addEventListener('click', function() {
        const wrapper = this.closest('.password-input-wrapper');
        const input = wrapper.querySelector('input');
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        this.querySelector('.eye-open').hidden = isPassword;
        this.querySelector('.eye-closed').hidden = !isPassword;
      });
    });

    // 2FA
    if (elements.enable2faBtn) {
      elements.enable2faBtn.addEventListener('click', () => openModal(elements.enable2faModal));
    }

    // 2FA method tabs
    elements.twofaMethodTabs.forEach(tab => {
      tab.addEventListener('click', function() {
        const method = this.dataset.method;
        elements.twofaMethodTabs.forEach(t => t.classList.toggle('active', t === this));
        elements.twofaMethodContents.forEach(c => c.classList.toggle('active', c.id === `2fa${method.charAt(0).toUpperCase() + method.slice(1)}Content`));
      });
    });

    // Copy 2FA key
    if (elements.copy2faKey) {
      elements.copy2faKey.addEventListener('click', copy2faKey);
    }

    // Send 2FA SMS
    if (elements.send2faSms) {
      elements.send2faSms.addEventListener('click', send2faSms);
    }

    // Revoke all sessions
    if (elements.revokeAllSessions) {
      elements.revokeAllSessions.addEventListener('click', revokeAllSessions);
    }

    // Email preferences toggles
    renderEmailPrefs();
  }

  function handlePasswordChange(e) {
    e.preventDefault();

    const current = elements.currentPassword.value;
    const newPass = elements.newPassword.value;
    const confirm = elements.confirmPassword.value;

    // Validate
    if (!current) {
      showFieldError(elements.currentPassword, 'Mot de passe actuel requis');
      return;
    }

    if (newPass.length < 8) {
      showFieldError(elements.newPassword, 'Le mot de passe doit contenir au moins 8 caractères');
      return;
    }

    if (newPass !== confirm) {
      showFieldError(elements.confirmPassword, 'Les mots de passe ne correspondent pas');
      return;
    }

    // Simulate API call
    const submitBtn = elements.passwordForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = '...';

    setTimeout(() => {
      // In real app, verify current password with backend
      window.CombatArena.showToast('Mot de passe mis à jour avec succès', 'success');
      elements.passwordForm.reset();
      updatePasswordStrength();
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }, 1000);
  }

  function updatePasswordStrength() {
    const password = elements.newPassword.value;
    const strength = calculatePasswordStrength(password);

    elements.strengthFill.className = 'strength-fill ' + strength.level;
    elements.strengthText.textContent = strength.text;

    if (password.length === 0) {
      elements.strengthFill.style.width = '0%';
      elements.strengthText.textContent = 'Force du mot de passe';
    }
  }

  function calculatePasswordStrength(password) {
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) return { level: 'weak', text: 'Faible - Ajoutez majuscules, chiffres, symboles' };
    if (score <= 3) return { level: 'fair', text: 'Moyen - Allongez le mot de passe' };
    if (score <= 4) return { level: 'good', text: 'Bon - Ajoutez des symboles' };
    return { level: 'strong', text: 'Fort - Excellent!' };
  }

  function validateConfirmPassword() {
    const newPass = elements.newPassword.value;
    const confirm = elements.confirmPassword.value;

    if (confirm && newPass !== confirm) {
      showFieldError(elements.confirmPassword, 'Les mots de passe ne correspondent pas');
    } else {
      clearFieldError(elements.confirmPassword);
    }
  }

  function showFieldError(input, message) {
    input.style.borderColor = 'var(--ufc-red)';
    const errorEl = input.parentElement.querySelector('.form-error');
    if (errorEl) errorEl.textContent = message;
    input.setAttribute('aria-invalid', 'true');
  }

  function clearFieldError(input) {
    input.style.borderColor = '';
    const errorEl = input.parentElement.querySelector('.form-error');
    if (errorEl) errorEl.textContent = '';
    input.removeAttribute('aria-invalid');
  }

  function copy2faKey() {
    const key = elements.twofaManualKey.textContent;
    navigator.clipboard.writeText(key).then(() => {
      window.CombatArena.showToast('Clé copiée dans le presse-papiers', 'success');
      elements.copy2faKey.textContent = 'Copié !';
      setTimeout(() => elements.copy2faKey.textContent = 'Copier', 2000);
    });
  }

  function send2faSms() {
    const phone = elements.twofaPhoneNumber.value;
    if (!phone) {
      window.CombatArena.showToast('Entrez un numéro de téléphone', 'error');
      return;
    }

    elements.send2faSms.disabled = true;
    elements.send2faSms.textContent = 'Envoi...';

    setTimeout(() => {
      elements.twofaSmsVerifyGroup.hidden = false;
      elements.send2faSms.hidden = true;
      window.CombatArena.showToast('Code envoyé par SMS', 'success');
    }, 1000);
  }

  function renderSessions() {
    if (!elements.sessionsList) return;

    elements.sessionsList.innerHTML = state.sessions.map(session => `
      <div class="session-item" data-session-id="${session.id}">
        <div class="session-info">
          <div class="session-device-icon">
            ${getDeviceIcon(session.device)}
          </div>
          <div class="session-details">
            <span class="session-device">${session.device}</span>
            <span class="session-meta">${session.location} • Dernière activité: ${formatDateTime(session.lastActive)}</span>
          </div>
        </div>
        ${session.current ? '<span class="session-current">Session actuelle</span>' : `
          <button class="session-revoke" data-session-id="${session.id}">Révoquer</button>
        `}
      </div>
    `).join('');

    $$('.session-revoke', elements.sessionsList).forEach(btn => {
      btn.addEventListener('click', function() {
        revokeSession(this.dataset.sessionId);
      });
    });
  }

  function revokeSession(sessionId) {
    state.sessions = state.sessions.filter(s => s.id !== sessionId);
    renderSessions();
    window.CombatArena.showToast('Session révoquée', 'success');
  }

  function revokeAllSessions() {
    const otherSessions = state.sessions.filter(s => !s.current).length;
    if (otherSessions === 0) {
      window.CombatArena.showToast('Aucune autre session à révoquer', 'info');
      return;
    }

    if (confirm(`Révoquer ${otherSessions} autre${otherSessions > 1 ? 's' : ''} session${otherSessions > 1 ? 's' : ''} ?`)) {
      state.sessions = state.sessions.filter(s => s.current);
      renderSessions();
      window.CombatArena.showToast(`${otherSessions} session${otherSessions > 1 ? 's' : ''} révoquée${otherSessions > 1 ? 's' : ''}`, 'success');
    }
  }

  function renderEmailPrefs() {
    if (!elements.emailPrefs) return;

    elements.emailPrefs.innerHTML = state.emailPrefs.map(pref => `
      <div class="email-pref-item">
        <div class="email-pref-info">
          <span class="email-pref-title">${getPrefTitle(pref.key)}</span>
          <span class="email-pref-desc">${getPrefDesc(pref.key)}</span>
        </div>
        <label class="toggle-switch">
          <input type="checkbox" ${pref.enabled ? 'checked' : ''} data-pref-key="${pref.key}">
          <span class="toggle-slider"></span>
        </label>
      </div>
    `).join('');

    $$('.toggle-switch input', elements.emailPrefs).forEach(input => {
      input.addEventListener('change', function() {
        const key = this.dataset.prefKey;
        const pref = state.emailPrefs.find(p => p.key === key);
        if (pref) {
          pref.enabled = this.checked;
          localStorage.setItem('combatArenaEmailPrefs', JSON.stringify(state.emailPrefs));
          window.CombatArena.showToast('Préférences mises à jour', 'success');
        }
      });
    });
  }

  function getPrefTitle(key) {
    const titles = {
      ar: {
        orders: 'Confirmations de commande',
        shipping: 'Notifications d\'expédition',
        promos: 'Offres et promotions',
        newsletter: 'Newsletter hebdomadaire',
        security: 'Alertes de sécurité',
        wishlist: 'Rappels liste d\'envies'
      },
      fr: {
        orders: 'Confirmations de commande',
        shipping: 'Notifications d\'expédition',
        promos: 'Offres et promotions',
        newsletter: 'Newsletter hebdomadaire',
        security: 'Alertes de sécurité',
        wishlist: 'Rappels liste d\'envies'
      }
    };
    return titles[state.lang]?.[key] || titles.fr[key] || key;
  }

  function getPrefDesc(key) {
    const descs = {
      ar: {
        orders: 'Recevez un email à chaque commande',
        shipping: 'Suivi de livraison et mise à jour de statut',
        promos: 'Codes promo exclusifs et ventes flash',
        newsletter: 'Actualités, conseils d\'entraînement, nouveautés',
        security: 'Connexions suspectes, changements de mot de passe',
        wishlist: 'Alertes de baisse de prix sur vos favoris'
      },
      fr: {
        orders: 'Recevez un email à chaque commande',
        shipping: 'Suivi de livraison et mise à jour de statut',
        promos: 'Codes promo exclusifs et ventes flash',
        newsletter: 'Actualités, conseils d\'entraînement, nouveautés',
        security: 'Connexions suspectes, changements de mot de passe',
        wishlist: 'Alertes de baisse de prix sur vos favoris'
      }
    };
    return descs[state.lang]?.[key] || descs.fr[key] || '';
  }

  /* ========================================
     NOTIFICATIONS TAB
     ======================================== */
  function initNotificationsTab() {
    elements.notificationFilters.forEach(filter => {
      filter.addEventListener('click', function() {
        state.notificationFilter = this.dataset.filter;
        elements.notificationFilters.forEach(f => f.classList.toggle('active', f === this));
        renderNotifications();
      });
    });

    if (elements.markAllReadBtn) {
      elements.markAllReadBtn.addEventListener('click', markAllNotificationsRead);
    }
  }

  function getFilteredNotifications() {
    let filtered = [...state.notifications];

    switch (state.notificationFilter) {
      case 'unread':
        filtered = filtered.filter(n => !n.read);
        break;
      case 'orders':
      case 'promos':
      case 'system':
        filtered = filtered.filter(n => n.type === state.notificationFilter);
        break;
    }

    // Sort by time descending
    filtered.sort((a, b) => new Date(b.time) - new Date(a.time));

    return filtered;
  }

  function renderNotifications() {
    if (!elements.notificationsList) return;

    const filteredNotifications = getFilteredNotifications();
    const pageSize = 10;
    const totalPages = Math.ceil(filteredNotifications.length / pageSize);
    const currentPage = state.notificationsCurrentPage || 1;
    const start = (currentPage - 1) * pageSize;
    const pageNotifications = filteredNotifications.slice(start, start + pageSize);

    elements.notificationsList.innerHTML = pageNotifications.map(notification => `
      <article class="notification-item ${!notification.read ? 'unread' : ''}" data-notification-id="${notification.id}">
        <div class="notification-icon">
          ${getNotificationTypeIcon(notification.type)}
        </div>
        <div class="notification-content">
          <div class="notification-header">
            <h4 class="notification-title">${notification.title}</h4>
            <span class="notification-time">${formatDateTime(notification.time)}</span>
          </div>
          <p class="notification-message">${notification.message}</p>
          <div class="notification-actions">
            ${!notification.read ? `<button class="btn btn-sm btn-outline mark-read-btn" data-notification-id="${notification.id}">Marquer comme lu</button>` : ''}
            ${notification.type === 'order' ? `<button class="btn btn-sm btn-primary view-order-notif" data-notification-id="${notification.id}">Voir la commande</button>` : ''}
            <button class="btn btn-sm btn-secondary delete-notification" data-notification-id="${notification.id}" aria-label="Supprimer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
        </div>
      </article>
    `).join('');

    // Add event listeners
    $$('.mark-read-btn', elements.notificationsList).forEach(btn => {
      btn.addEventListener('click', function() {
        markNotificationRead(this.dataset.notificationId);
      });
    });

    $$('.view-order-notif', elements.notificationsList).forEach(btn => {
      btn.addEventListener('click', function() {
        const notif = state.notifications.find(n => n.id === this.dataset.notificationId);
        if (notif) {
          // Extract order ID from message
          const match = notif.message.match(/ORD-\d+-\d+/);
          if (match) {
            openOrderDetailModal(match[0]);
          }
        }
      });
    });

    $$('.delete-notification', elements.notificationsList).forEach(btn => {
      btn.addEventListener('click', function() {
        deleteNotification(this.dataset.notificationId);
      });
    });

    // Render pagination
    renderNotificationsPagination(totalPages, currentPage);
  }

  function renderNotificationsPagination(totalPages, currentPage) {
    if (!elements.notificationsPagination) return;

    if (totalPages <= 1) {
      elements.notificationsPagination.innerHTML = '';
      return;
    }

    let html = '';
    html += `<button class="pagination-btn" ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 18l-6-6 6-6"/></svg></button>`;

    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage + 1 < maxVisible) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    if (startPage > 1) {
      html += `<button class="pagination-btn" data-page="1">1</button>`;
      if (startPage > 2) html += `<span class="pagination-ellipsis">...</span>`;
    }

    for (let i = startPage; i <= endPage; i++) {
      html += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) html += `<span class="pagination-ellipsis">...</span>`;
      html += `<button class="pagination-btn" data-page="${totalPages}">${totalPages}</button>`;
    }

    html += `<button class="pagination-btn" ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 18l6-6-6-6"/></svg></button>`;

    elements.notificationsPagination.innerHTML = html;

    $$('.pagination-btn', elements.notificationsPagination).forEach(btn => {
      btn.addEventListener('click', function() {
        if (!this.disabled) {
          state.notificationsCurrentPage = parseInt(this.dataset.page, 10);
          renderNotifications();
        }
      });
    });
  }

  function markNotificationRead(notificationId) {
    const notification = state.notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      localStorage.setItem('combatArenaNotifications', JSON.stringify(state.notifications));
      renderNotifications();
    }
  }

  function markAllNotificationsRead() {
    state.notifications.forEach(n => n.read = true);
    localStorage.setItem('combatArenaNotifications', JSON.stringify(state.notifications));
    renderNotifications();
    window.CombatArena.showToast('Toutes les notifications marquées comme lues', 'success');
  }

  function deleteNotification(notificationId) {
    state.notifications = state.notifications.filter(n => n.id !== notificationId);
    localStorage.setItem('combatArenaNotifications', JSON.stringify(state.notifications));
    renderNotifications();
    window.CombatArena.showToast('Notification supprimée', 'success');
  }

  /* ========================================
     EDIT PROFILE MODAL
     ======================================== */
  function initEditProfileModal() {
    if (elements.editProfileBtn) {
      elements.editProfileBtn.addEventListener('click', openEditProfileModal);
    }

    if (elements.closeEditProfileModal) {
      elements.closeEditProfileModal.addEventListener('click', () => closeModal(elements.editProfileModal));
    }

    if (elements.cancelEditProfile) {
      elements.cancelEditProfile.addEventListener('click', () => closeModal(elements.editProfileModal));
    }

    if (elements.saveEditProfile) {
      elements.saveEditProfile.addEventListener('click', saveEditProfile);
    }
  }

  function openEditProfileModal() {
    // Pre-fill form
    $('#editFirstName').value = state.user.firstName;
    $('#editLastName').value = state.user.lastName;
    $('#editEmail').value = state.user.email;
    $('#editPhone').value = state.user.phone;
    $('#editBirthDate').value = state.user.birthDate || '';
    $('#editGender').value = state.user.gender || '';
    $('#editNewsletter').checked = state.user.newsletter;
    $('#editSms').checked = state.user.sms;

    openModal(elements.editProfileModal);
  }

  function saveEditProfile() {
    const formData = new FormData(elements.editProfileForm);

    state.user.firstName = formData.get('firstName');
    state.user.lastName = formData.get('lastName');
    state.user.email = formData.get('email');
    state.user.phone = formData.get('phone');
    state.user.birthDate = formData.get('birthDate');
    state.user.gender = formData.get('gender');
    state.user.newsletter = formData.get('newsletter') === 'on';
    state.user.sms = formData.get('sms') === 'on';

    localStorage.setItem('combatArenaUser', JSON.stringify(state.user));

    renderProfile();
    closeModal(elements.editProfileModal);
    window.CombatArena.showToast('Profil mis à jour', 'success');
  }

  /* ========================================
     MODAL SYSTEM
     ======================================== */
  function openModal(modal) {
    if (!modal) return;
    modal.hidden = false;
    // Force reflow for animation
    modal.offsetHeight;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Focus first focusable element
    const focusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    focusable?.focus();

    // Trap focus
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

  // Close modal on overlay click
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-overlay')) {
      closeModal(e.target);
    }
  });

  // Close modal on Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      const openModal = document.querySelector('.modal-overlay.open');
      if (openModal) closeModal(openModal);
    }
  });

  // Modal close buttons
  $$('.modal-close, .modal-close-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const modal = this.closest('.modal-overlay');
      closeModal(modal);
    });
  });

  // 2FA confirm
  if (elements.confirmEnable2fa) {
    elements.confirmEnable2fa.addEventListener('click', enable2fa);
  }

  function enable2fa() {
    const activeTab = document.querySelector('.2fa-method-tab.active');
    const method = activeTab?.dataset.method;

    if (method === 'app') {
      const code = elements.twofaVerifyCode.value;
      if (!code || code.length !== 6) {
        window.CombatArena.showToast('Entrez un code à 6 chiffres', 'error');
        return;
      }
    } else {
      const code = elements.twofaSmsCode.value;
      if (!code || code.length !== 6) {
        window.CombatArena.showToast('Entrez le code reçu par SMS', 'error');
        return;
      }
    }

    state.user.twoFAEnabled = true;
    localStorage.setItem('combatArenaUser', JSON.stringify(state.user));

    closeModal(elements.enable2faModal);
    window.CombatArena.showToast('Authentification à deux facteurs activée', 'success');
    renderSessions(); // Refresh to show 2FA status if needed
  }

  // Delete address confirm
  if (elements.confirmDeleteAddress) {
    elements.confirmDeleteAddress.addEventListener('click', deleteAddress);
  }

  /* ========================================
     LOGOUT
     ======================================== */
  function initLogout() {
    if (elements.logoutBtn) {
      elements.logoutBtn.addEventListener('click', handleLogout);
    }
  }

  function handleLogout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
      // Clear session data but keep preferences
      localStorage.removeItem('combatArenaUser');
      localStorage.removeItem('combatArenaCartCount');
      window.CombatArena.showToast('Déconnexion réussie', 'success');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1000);
    }
  }

  /* ========================================
     LOAD SAVED DATA
     ======================================== */
  function loadSavedData() {
    // Load user
    const savedUser = localStorage.getItem('combatArenaUser');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        state.user = { ...state.user, ...user };
      } catch (e) {
        console.warn('Failed to parse saved user data');
      }
    }

    // Load addresses
    const savedAddresses = localStorage.getItem('combatArenaAddresses');
    if (savedAddresses) {
      try {
        state.addresses = JSON.parse(savedAddresses);
      } catch (e) {
        console.warn('Failed to parse saved addresses');
      }
    }

    // Load wishlist
    const savedWishlist = localStorage.getItem('combatArenaWishlist');
    if (savedWishlist) {
      try {
        state.wishlist = JSON.parse(savedWishlist);
      } catch (e) {
        console.warn('Failed to parse saved wishlist');
      }
    }

    // Load notifications
    const savedNotifications = localStorage.getItem('combatArenaNotifications');
    if (savedNotifications) {
      try {
        state.notifications = JSON.parse(savedNotifications);
      } catch (e) {
        console.warn('Failed to parse saved notifications');
      }
    }

    // Load sessions
    const savedSessions = localStorage.getItem('combatArenaSessions');
    if (savedSessions) {
      try {
        state.sessions = JSON.parse(savedSessions);
      } catch (e) {
        console.warn('Failed to parse saved sessions');
      }
    }

    // Load email prefs
    const savedEmailPrefs = localStorage.getItem('combatArenaEmailPrefs');
    if (savedEmailPrefs) {
      try {
        state.emailPrefs = JSON.parse(savedEmailPrefs);
      } catch (e) {
        console.warn('Failed to parse saved email prefs');
      }
    }

    // Update user stats from loaded data
    state.user.ordersCount = state.orders.length;
    state.user.wishlistCount = state.wishlist.length;
    state.user.addressesCount = state.addresses.length;
    state.user.spent = state.orders.reduce((sum, o) => sum + o.total, 0);
  }

  /* ========================================
     BADGE TEXT HELPER
     ======================================== */
  function getBadgeText(badge) {
    const texts = {
      sale: 'PROMO',
      new: 'NOUVEAU',
      bestseller: 'BEST-SELLER'
    };
    return texts[badge] || badge.toUpperCase();
  }

  /* ========================================
     INITIALIZATION
     ======================================== */
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    // Load saved data first
    loadSavedData();

    cacheElements();

    // Initialize all components
    initTabNavigation();
    initOrdersTab();
    initAddressesTab();
    initWishlistTab();
    initSecurityTab();
    initNotificationsTab();
    initEditProfileModal();
    initLogout();

    // Render initial state
    renderProfile();
    renderRecentOrders();

    // Set initial active tab
    const hash = window.location.hash.slice(1);
    if (hash && ['overview', 'orders', 'addresses', 'wishlist', 'security', 'notifications'].includes(hash)) {
      switchTab(hash);
    } else {
      switchTab('overview');
    }

    // Handle hash changes
    window.addEventListener('hashchange', function() {
      const hash = window.location.hash.slice(1);
      if (hash && ['overview', 'orders', 'addresses', 'wishlist', 'security', 'notifications'].includes(hash)) {
        switchTab(hash);
      }
    });

    console.log('Combat Arena Account Page initialized');
  }

  // Start
  init();

  // Expose globally for debugging
  window.CombatArenaAccount = {
    state,
    switchTab,
    openOrderDetailModal,
    openAddressModal,
    openDeleteAddressModal,
    openEditProfileModal
  };

})();