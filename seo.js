/**
 * Combat Arena Maroc - SEO Module
 * Génère dynamiquement les métadonnées SEO techniques :
 * - JSON-LD Structured Data (Schema.org)
 * - Open Graph / Twitter Cards
 * - hreflang alternates
 * - Canonical URLs
 * - Meta robots
 */

(function() {
    'use strict';

    // Configuration site
    const SITE_CONFIG = {
        name: 'Combat Arena Maroc',
        nameAr: 'كومبات أرينا المغرب',
        url: 'https://combatarena.ma',
        logo: 'https://combatarena.ma/assets/logo.png',
        logoAlt: 'Combat Arena Maroc - Équipements de combat professionnels',
        description: 'Rabat Combat Arena - Équipements MMA, Boxe, Muay Thai, JJB, Kickboxing. Livraison 48h au Maroc, paiement à la livraison, marques officielles.',
        descriptionAr: 'ربات كومبات أرينا - معدات الملاكمة، موي تاي، جوجيتسو، كيك بوكسينغ. توصيل 48 ساعة، دفع عند الاستلام، ماركات رسمية.',
        twitterHandle: '@CombatArenaMA',
        facebookAppId: '123456789012345',
        organization: {
            '@type': 'Organization',
            name: 'Combat Arena Maroc',
            alternateName: 'كومبات أرينا المغرب',
            url: 'https://combatarena.ma',
            logo: 'https://combatarena.ma/assets/logo.png',
            sameAs: [
                'https://instagram.com/combatarena_ma',
                'https://facebook.com/CombatArenaMaroc',
                'https://tiktok.com/@combatarena_ma',
                'https://youtube.com/@CombatArenaMaroc'
            ],
            contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+212-5-22-00-00-00',
                contactType: 'customer service',
                availableLanguage: ['Arabic', 'French'],
                areaServed: 'MA'
            },
            address: {
                '@type': 'PostalAddress',
                streetAddress: 'Hay Riad, Agdal',
                addressLocality: 'Rabat',
                addressCountry: 'MA'
            },
            foundingDate: '2020',
            knowsAbout: ['MMA', 'Boxe', 'Muay Thai', 'Jiu-Jitsu Brésilien', 'Kickboxing', 'Équipements de combat']
        }
    };

    // Mapping des pages pour hreflang et canonical
    const PAGE_MAPPING = {
        'index.html': { ar: '/', fr: '/fr/' },
        'products.html': { ar: '/produits/', fr: '/fr/produits/' },
        'product.html': { ar: '/produit/', fr: '/fr/produit/' },
        'cart.html': { ar: '/panier/', fr: '/fr/panier/' },
        'checkout.html': { ar: '/commande/', fr: '/fr/commande/' },
        'account.html': { ar: '/compte/', fr: '/fr/compte/' },
        'contact.html': { ar: '/contact/', fr: '/fr/contact/' },
        'about.html': { ar: '/a-propos/', fr: '/fr/a-propos/' },
        'shipping.html': { ar: '/livraison-retours/', fr: '/fr/livraison-retours/' },
        'offers.html': { ar: '/promos/', fr: '/fr/promos/' },
        'privacy.html': { ar: '/confidentialite/', fr: '/fr/confidentialite/' },
        'terms.html': { ar: '/cgv/', fr: '/fr/cgv/' },
        'legal.html': { ar: '/mentions-legales/', fr: '/fr/mentions-legales/' },
        'tracking.html': { ar: '/suivi/', fr: '/fr/suivi/' },
        'size-guide.html': { ar: '/guide-tailles/', fr: '/fr/guide-tailles/' },
        'faq.html': { ar: '/faq/', fr: '/fr/faq/' },
        'search.html': { ar: '/recherche/', fr: '/fr/recherche/' },
        'loyalty.html': { ar: '/fidelite/', fr: '/fr/fidelite/' }
    };

    // Produits pour structured data (synchronisé avec products.json)
    const PRODUCTS_DATA = {
        1: { id: 1, name: 'Gants MMA Pro Fight', nameFr: 'Gants MMA Pro Fight', discipline: 'mma', brand: 'Venum', price: 899, originalPrice: 1199, rating: 4.8, reviews: 124, image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800&h=800&fit=crop', sku: 'CA-MMA-001', currency: 'MAD', availability: 'InStock', condition: 'New' },
        2: { id: 2, name: 'Short MMA Fight Short', nameFr: 'Short MMA Fight Short', discipline: 'mma', brand: 'Venum', price: 349, originalPrice: 449, rating: 4.7, reviews: 145, image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=800&fit=crop', sku: 'CA-MMA-002', currency: 'MAD', availability: 'InStock', condition: 'New' },
        3: { id: 3, name: 'Rashguard MMA Compression', nameFr: 'Rashguard MMA Compression', discipline: 'mma', brand: 'Hayabusa', price: 449, originalPrice: null, rating: 4.9, reviews: 89, image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800&h=800&fit=crop', sku: 'CA-MMA-003', currency: 'MAD', availability: 'InStock', condition: 'New' },
        4: { id: 4, name: 'Protège-tibias MMA Gel', nameFr: 'Protège-tibias MMA Gel', discipline: 'mma', brand: 'Fairtex', price: 599, originalPrice: 749, rating: 4.6, reviews: 67, image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800&h=800&fit=crop', sku: 'CA-MMA-004', currency: 'MAD', availability: 'InStock', condition: 'New' },
        5: { id: 5, name: 'Gants Boxe 16oz Competition', nameFr: 'Gants Boxe 16oz Competition', discipline: 'boxing', brand: 'Cleto Reyes', price: 799, originalPrice: 999, rating: 4.7, reviews: 156, image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=800&h=800&fit=crop', sku: 'CA-BOX-005', currency: 'MAD', availability: 'InStock', condition: 'New' },
        6: { id: 6, name: 'Gants Boxe 12oz Sparring', nameFr: 'Gants Boxe 12oz Sparring', discipline: 'boxing', brand: 'Winning', price: 1899, originalPrice: null, rating: 4.9, reviews: 203, image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=800&h=800&fit=crop', sku: 'CA-BOX-006', currency: 'MAD', availability: 'InStock', condition: 'New' },
        7: { id: 7, name: 'Bandages Boxe 4.5m Lot de 2', nameFr: 'Bandages Boxe 4.5m Lot de 2', discipline: 'boxing', brand: 'RDX Sports', price: 149, originalPrice: 199, rating: 4.8, reviews: 312, image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800&h=800&fit=crop', sku: 'CA-BOX-007', currency: 'MAD', availability: 'InStock', condition: 'New' },
        8: { id: 8, name: 'Casque Boxe Pro Full Face', nameFr: 'Casque Boxe Pro Full Face', discipline: 'boxing', brand: 'Venum', price: 599, originalPrice: 749, rating: 4.5, reviews: 78, image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=800&h=800&fit=crop', sku: 'CA-BOX-008', currency: 'MAD', availability: 'InStock', condition: 'New' },
        9: { id: 9, name: 'Protège-dents Gel Fit', nameFr: 'Protège-dents Gel Fit', discipline: 'boxing', brand: 'RDX Sports', price: 199, originalPrice: null, rating: 4.5, reviews: 78, image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800&h=800&fit=crop', sku: 'CA-BOX-009', currency: 'MAD', availability: 'InStock', condition: 'New' },
        10: { id: 10, name: 'Gants Muay Thai 12oz', nameFr: 'Gants Muay Thai 12oz', discipline: 'muaythai', brand: 'Fairtex', price: 849, originalPrice: null, rating: 4.9, reviews: 189, image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800&h=800&fit=crop', sku: 'CA-MUAY-010', currency: 'MAD', availability: 'InStock', condition: 'New' }
        // Les autres produits peuvent être ajoutés selon les besoins
    };

    // Utilitaires
    function getCurrentPage() {
        const path = window.location.pathname;
        const filename = path.split('/').pop() || 'index.html';
        return filename;
    }

    function getCurrentLang() {
        return document.documentElement.lang === 'ar' ? 'ar' : 'fr';
    }

    function getCanonicalURL(page = getCurrentPage()) {
        const lang = getCurrentLang();
        const baseUrl = SITE_CONFIG.url;
        const mapping = PAGE_MAPPING[page] || { ar: '/' + page.replace('.html', '/'), fr: '/fr/' + page.replace('.html', '/') };
        return baseUrl + (lang === 'ar' ? mapping.ar : mapping.fr);
    }

    function getAlternateURLs(page = getCurrentPage()) {
        const mapping = PAGE_MAPPING[page] || { ar: '/' + page.replace('.html', '/'), fr: '/fr/' + page.replace('.html', '/') };
        return {
            ar: SITE_CONFIG.url + mapping.ar,
            fr: SITE_CONFIG.url + mapping.fr,
            'x-default': SITE_CONFIG.url + mapping.ar
        };
    }

    function getPageTitle(page = getCurrentPage()) {
        const titles = {
            'index.html': { ar: 'Combat Arena Maroc | Équipements de Combat Professionnels', fr: 'Combat Arena Maroc | Équipements de Combat Professionnels' },
            'products.html': { ar: 'Tous les Produits | Combat Arena Maroc', fr: 'Tous les Produits | Combat Arena Maroc' },
            'product.html': { ar: 'Produit | Combat Arena Maroc', fr: 'Produit | Combat Arena Maroc' },
            'cart.html': { ar: 'Mon Panier | Combat Arena Maroc', fr: 'Mon Panier | Combat Arena Maroc' },
            'checkout.html': { ar: 'Finaliser la commande | Combat Arena Maroc', fr: 'Finaliser la commande | Combat Arena Maroc' },
            'account.html': { ar: 'Mon Compte | Combat Arena Maroc', fr: 'Mon Compte | Combat Arena Maroc' },
            'contact.html': { ar: 'Contact | Combat Arena Maroc', fr: 'Contact | Combat Arena Maroc' },
            'about.html': { ar: 'À Propos | Combat Arena Maroc', fr: 'À Propos | Combat Arena Maroc' },
            'shipping.html': { ar: 'Livraison & Retours | Combat Arena Maroc', fr: 'Livraison & Retours | Combat Arena Maroc' },
            'offers.html': { ar: 'Promos & Offres | Combat Arena Maroc', fr: 'Promos & Offres | Combat Arena Maroc' },
            'privacy.html': { ar: 'Politique de Confidentialité | Combat Arena Maroc', fr: 'Politique de Confidentialité | Combat Arena Maroc' },
            'terms.html': { ar: 'CGV | Combat Arena Maroc', fr: 'CGV | Combat Arena Maroc' },
            'legal.html': { ar: 'Mentions Légales | Combat Arena Maroc', fr: 'Mentions Légales | Combat Arena Maroc' },
            'tracking.html': { ar: 'Suivre ma Commande | Combat Arena Maroc', fr: 'Suivre ma Commande | Combat Arena Maroc' },
            'size-guide.html': { ar: 'Guide des Tailles | Combat Arena Maroc', fr: 'Guide des Tailles | Combat Arena Maroc' },
            'faq.html': { ar: 'FAQ | Combat Arena Maroc', fr: 'FAQ | Combat Arena Maroc' },
            'search.html': { ar: 'Recherche | Combat Arena Maroc', fr: 'Recherche | Combat Arena Maroc' },
            'loyalty.html': { ar: 'Programme Fidélité | Combat Arena Maroc', fr: 'Programme Fidélité | Combat Arena Maroc' }
        };
        const lang = getCurrentLang();
        return titles[page]?.[lang] || titles[page]?.fr || 'Combat Arena Maroc';
    }

    function getPageDescription(page = getCurrentPage()) {
        const descriptions = {
            'index.html': { ar: 'Rabat Combat Arena - Équipements MMA, Boxe, Muay Thai, JJB, Kickboxing. 40+ marques premium. Livraison 48h Maroc, paiement à la livraison.', fr: 'Rabat Combat Arena - Équipements MMA, Boxe, Muay Thai, JJB, Kickboxing. 40+ marques premium. Livraison 48h Maroc, paiement à la livraison.' },
            'products.html': { ar: 'Combat Arena Maroc - Tous nos équipements de combat. MMA, Boxe, Muay Thai, JJB, Kickboxing. 40+ marques. Livraison 48h Maroc, paiement à la livraison.', fr: 'Combat Arena Maroc - Tous nos équipements de combat. MMA, Boxe, Muay Thai, JJB, Kickboxing. 40+ marques. Livraison 48h Maroc, paiement à la livraison.' },
            'product.html': { ar: 'Combat Arena Maroc - Détails produit. Équipements MMA, Boxe, Muay Thai, JJB, Kickboxing.', fr: 'Combat Arena Maroc - Détails produit. Équipements MMA, Boxe, Muay Thai, JJB, Kickboxing.' },
            'cart.html': { ar: 'Combat Arena Maroc - Votre panier d\'équipements de combat. Livraison 48h, paiement à la livraison, retours gratuits.', fr: 'Combat Arena Maroc - Votre panier d\'équipements de combat. Livraison 48h, paiement à la livraison, retours gratuits.' },
            'checkout.html': { ar: 'Combat Arena Maroc - Finalisez votre commande. Paiement sécurisé, livraison 48h, paiement à la livraison disponible.', fr: 'Combat Arena Maroc - Finalisez votre commande. Paiement sécurisé, livraison 48h, paiement à la livraison disponible.' },
            'contact.html': { ar: 'Combat Arena Maroc - Contactez-nous. Service client 9h-19h, WhatsApp, email, showroom Casablanca. Réponse sous 2h.', fr: 'Combat Arena Maroc - Contactez-nous. Service client 9h-19h, WhatsApp, email, showroom Casablanca. Réponse sous 2h.' },
            'about.html': { ar: 'Combat Arena Maroc - Votre spécialiste équipements MMA, Boxe, Muay Thai, JJB, Kickboxing. 40+ marques premium, livraison 48h Maroc.', fr: 'Combat Arena Maroc - Votre spécialiste équipements MMA, Boxe, Muay Thai, JJB, Kickboxing. 40+ marques premium, livraison 48h Maroc.' }
        };
        const lang = getCurrentLang();
        return descriptions[page]?.[lang] || SITE_CONFIG.description;
    }

    function getPageImage(page = getCurrentPage()) {
        const images = {
            'index.html': 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=1200&h=630&fit=crop',
            'products.html': 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=1200&h=630&fit=crop',
            'product.html': 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=1200&h=630&fit=crop',
            'about.html': 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=1200&h=630&fit=crop',
            'contact.html': 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=1200&h=630&fit=crop',
            'offers.html': 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=1200&h=630&fit=crop'
        };
        return images[page] || SITE_CONFIG.logo;
    }

    // Génération des JSON-LD
    function generateOrganizationSchema() {
        return {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            ...SITE_CONFIG.organization
        };
    }

    function generateWebSiteSchema() {
        return {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_CONFIG.name,
            alternateName: SITE_CONFIG.nameAr,
            url: SITE_CONFIG.url,
            potentialAction: {
                '@type': 'SearchAction',
                target: {
                    '@type': 'EntryPoint',
                    urlTemplate: SITE_CONFIG.url + '/recherche/?q={search_term_string}'
                },
                'query-input': 'required name=search_term_string'
            },
            publisher: generateOrganizationSchema()
        };
    }

    function generateBreadcrumbSchema(breadcrumbs) {
        return {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: breadcrumbs.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: item.name,
                item: item.url
            }))
        };
    }

    function generateProductSchema(product) {
        if (!product) return null;

        const lang = getCurrentLang();
        const name = lang === 'ar' ? product.name : product.nameFr;

        const offers = {
            '@type': 'Offer',
            url: getCanonicalURL('product.html') + '?id=' + product.id,
            priceCurrency: product.currency,
            price: product.price,
            availability: 'https://schema.org/' + product.availability,
            itemCondition: 'https://schema.org/' + product.condition,
            seller: generateOrganizationSchema()
        };

        if (product.originalPrice && product.originalPrice > product.price) {
            offers.priceValidUntil = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        }

        return {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: name,
            description: product.description || '',
            image: product.image,
            sku: product.sku,
            brand: {
                '@type': 'Brand',
                name: product.brand
            },
            offers: offers,
            aggregateRating: product.rating ? {
                '@type': 'AggregateRating',
                ratingValue: product.rating,
                reviewCount: product.reviews,
                bestRating: 5,
                worstRating: 1
            } : undefined
        };
    }

    function generateItemListSchema(products, categoryName) {
        return {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: categoryName,
            itemListElement: products.map((product, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                item: generateProductSchema(product)
            }))
        };
    }

    function generateFAQSchema(faqs) {
        return {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(faq => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.answer
                }
            }))
        };
    }

    // Injection dans le DOM
    function injectMetaTags() {
        const page = getCurrentPage();
        const lang = getCurrentLang();
        const canonical = getCanonicalURL(page);
        const alternates = getAlternateURLs(page);
        const title = getPageTitle(page);
        const description = getPageDescription(page);
        const image = getPageImage(page);

        // Canonical
        let canonicalLink = document.querySelector('link[rel="canonical"]');
        if (!canonicalLink) {
            canonicalLink = document.createElement('link');
            canonicalLink.rel = 'canonical';
            document.head.appendChild(canonicalLink);
        }
        canonicalLink.href = canonical;

        // hreflang
        Object.entries(alternates).forEach(([hreflang, href]) => {
            let link = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`);
            if (!link) {
                link = document.createElement('link');
                link.rel = 'alternate';
                link.hreflang = hreflang;
                document.head.appendChild(link);
            }
            link.href = href;
        });

        // Meta description (mise à jour si existe)
        let metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.content = description;
        }

        // Open Graph
        const ogTags = {
            'og:type': page === 'product.html' ? 'product' : 'website',
            'og:url': canonical,
            'og:title': title,
            'og:description': description,
            'og:image': image,
            'og:image:width': '1200',
            'og:image:height': '630',
            'og:image:alt': SITE_CONFIG.logoAlt,
            'og:site_name': SITE_CONFIG.name,
            'og:locale': lang === 'ar' ? 'ar_MA' : 'fr_MA',
            'og:locale:alternate': lang === 'ar' ? 'fr_MA' : 'ar_MA'
        };

        if (page === 'product.html') {
            // Récupérer l'ID produit depuis l'URL
            const urlParams = new URLSearchParams(window.location.search);
            const productId = parseInt(urlParams.get('id'), 10);
            const product = PRODUCTS_DATA[productId];
            if (product) {
                ogTags['product:price:amount'] = product.price;
                ogTags['product:price:currency'] = product.currency;
                ogTags['product:brand'] = product.brand;
                ogTags['product:availability'] = product.availability;
                ogTags['product:condition'] = product.condition;
                ogTags['product:retailer_item_id'] = product.sku;
            }
        }

        Object.entries(ogTags).forEach(([property, content]) => {
            let meta = document.querySelector(`meta[property="${property}"]`);
            if (!meta) {
                meta = document.createElement('meta');
                meta.setAttribute('property', property);
                document.head.appendChild(meta);
            }
            meta.content = content;
        });

        // Twitter Cards
        const twitterTags = {
            'twitter:card': 'summary_large_image',
            'twitter:site': SITE_CONFIG.twitterHandle,
            'twitter:creator': SITE_CONFIG.twitterHandle,
            'twitter:url': canonical,
            'twitter:title': title,
            'twitter:description': description,
            'twitter:image': image,
            'twitter:image:alt': SITE_CONFIG.logoAlt
        };

        if (page === 'product.html') {
            const urlParams = new URLSearchParams(window.location.search);
            const productId = parseInt(urlParams.get('id'), 10);
            const product = PRODUCTS_DATA[productId];
            if (product) {
                twitterTags['twitter:label1'] = 'Prix';
                twitterTags['twitter:data1'] = product.price + ' ' + product.currency;
                twitterTags['twitter:label2'] = 'Marque';
                twitterTags['twitter:data2'] = product.brand;
            }
        }

        Object.entries(twitterTags).forEach(([name, content]) => {
            let meta = document.querySelector(`meta[name="${name}"]`);
            if (!meta) {
                meta = document.createElement('meta');
                meta.name = name;
                document.head.appendChild(meta);
            }
            meta.content = content;
        });

        // Meta robots (par défaut index, follow)
        let robotsMeta = document.querySelector('meta[name="robots"]');
        if (!robotsMeta) {
            robotsMeta = document.createElement('meta');
            robotsMeta.name = 'robots';
            document.head.appendChild(robotsMeta);
        }
        // Pages privées = noindex
        const noIndexPages = ['cart.html', 'checkout.html', 'account.html'];
        robotsMeta.content = noIndexPages.includes(page) ? 'noindex, nofollow' : 'index, follow';

        // Facebook App ID
        let fbAppId = document.querySelector('meta[property="fb:app_id"]');
        if (!fbAppId) {
            fbAppId = document.createElement('meta');
            fbAppId.setAttribute('property', 'fb:app_id');
            document.head.appendChild(fbAppId);
        }
        fbAppId.content = SITE_CONFIG.facebookAppId;
    }

    function injectJSONLD(schemas) {
        // Supprimer les anciens scripts JSON-LD générés par ce module
        document.querySelectorAll('script[type="application/ld+json"][data-seo-module]').forEach(s => s.remove());

        schemas.forEach(schema => {
            if (!schema) return;
            const script = document.createElement('script');
            script.type = 'application/ld+json';
            script.setAttribute('data-seo-module', 'true');
            script.textContent = JSON.stringify(schema, null, 2);
            document.head.appendChild(script);
        });
    }

    // API publique
    window.CombatArenaSEO = {
        init: function(pageBreadcrumbs, pageFAQs, pageProducts, pageCategory) {
            injectMetaTags();

            const schemas = [
                generateOrganizationSchema(),
                generateWebSiteSchema()
            ];

            // Breadcrumbs
            if (pageBreadcrumbs && pageBreadcrumbs.length > 0) {
                schemas.push(generateBreadcrumbSchema(pageBreadcrumbs));
            }

            // Page spécifique
            const page = getCurrentPage();

            if (page === 'product.html') {
                const urlParams = new URLSearchParams(window.location.search);
                const productId = parseInt(urlParams.get('id'), 10);
                const product = PRODUCTS_DATA[productId];
                if (product) {
                    schemas.push(generateProductSchema(product));
                }
            } else if (page === 'products.html' && pageProducts) {
                schemas.push(generateItemListSchema(pageProducts, pageCategory || 'Tous les produits'));
            } else if (pageFAQs && pageFAQs.length > 0) {
                schemas.push(generateFAQSchema(pageFAQs));
            }

            injectJSONLD(schemas);
        },

        // Mise à jour dynamique pour pages produits (chargement AJAX)
        updateProductSchema: function(productId) {
            const product = PRODUCTS_DATA[productId];
            if (product) {
                injectJSONLD([generateProductSchema(product)]);
            }
        },

        // Pour les pages de catégorie avec filtres
        updateCategorySchema: function(products, categoryName) {
            injectJSONLD([generateItemListSchema(products, categoryName)]);
        },

        // Helpers
        getCanonicalURL: getCanonicalURL,
        getAlternateURLs: getAlternateURLs,
        getCurrentLang: getCurrentLang,
        getCurrentPage: getCurrentPage
    };

    // Auto-init au chargement si pas déjà fait par la page
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            if (!window.CombatArenaSEO._initialized) {
                window.CombatArenaSEO.init();
                window.CombatArenaSEO._initialized = true;
            }
        });
    } else {
        if (!window.CombatArenaSEO._initialized) {
            window.CombatArenaSEO.init();
            window.CombatArenaSEO._initialized = true;
        }
    }

})();