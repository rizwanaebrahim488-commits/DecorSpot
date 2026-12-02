/**
 * DECORSPOT 2.0 — Newborn, Maternity, Pre-Wedding, Pre-Birthday & Commercial Portrait Studio
 * Studio Configurations & Interactivity Engine
 */

const STORAGE_KEY = 'decorspot_site_data';
const ENQUIRIES_KEY = 'decorspot_enquiries';

const DEFAULT_DATA = {
  studio: {
    name: "DecorSpot 2.0",
    subtitle: "newborn & creative portrait studio",
    heroEyebrow: "fine art & boutique portrait studio",
    heroTagline: "Little moments,\nbeautifully held.",
    heroDesc: "A warm, boutique photography studio located in Parolil Building, near HM Training School, Randarkara, Muvattupuzha. Specializing in timeless newborn & baby sessions, glowing maternity stories, cinematic pre-weddings, joyful pre-birthdays, and refined commercial brand imagery.",
    bookingNote: "Now reserving newborn, maternity, pre-wedding, pre-birthday & commercial dates",
    features: {
      sanitized: true,
      climate: true,
      babyLed: true,
      wardrobe: true,
      albums: true,
      commercialRig: true,
      outdoorSets: true
    }
  },
  contact: {
    email: "decorspot1@gmail.com",
    waNumber: "+91 88912 36399",
    waCleanNumber: "918891236399",
    waDefaultMsg: "Hello decorspot, I'd love to know more about a photography session.",
    instaUrl: "https://www.instagram.com/decorspot2.0?stkn=cG9yaDgxZTJtbzA1&utm_source=qr",
    instaHandle: "@decorspot2.0",
    locationDisplay: "Parolil Building, Near HM Training School, Randarkara, Muvattupuzha P.O. – 686673",
    mapsUrl: "https://maps.app.goo.gl/cPeBJjtVVJp8Q8dy6",
    workingHours: "Tue – Sun: 9:00 AM – 6:30 PM (Mondays by appointment)"
  },
  services: [
    {
      id: "newborn",
      title: "Newborn & Baby Shoot",
      category: "Signature Haven",
      badge: "Safe & Sanitized",
      desc: "Gentle, warm, and unhurried photo sessions for newborns and growing babies. We take all the time your baby needs for feeding and cuddles.",
      image: "img1.JPG",
      highlights: [
        "Warm, baby-safe and comfortable studio setup",
        "Clean wraps, cute outfits and props provided",
        "Baby-led timing with feeding and resting breaks",
        "Loving parent and sibling photos included"
      ],
      whatsappMsg: "Hello DecorSpot! I'd love to enquire about a Newborn / Baby Photoshoot."
    },
    {
      id: "maternity",
      title: "Maternity Photoshoot",
      category: "Motherhood",
      badge: "Studio & Outdoor",
      desc: "Celebrate your pregnancy with graceful, natural portraits honoring you and your growing baby bump.",
      image: "maternity_arch.jpg",
      highlights: [
        "Soft studio lighting or scenic outdoor sunset shoots",
        "Best scheduled between 28 to 34 weeks",
        "Husband and children warmly included",
        "Easy, guided posing so you feel comfortable"
      ],
      whatsappMsg: "Hello DecorSpot! I'd love to enquire about a Maternity Photoshoot."
    },
    {
      id: "prewedding",
      title: "Pre-Wedding & Couple Shoot",
      category: "Love Stories",
      badge: "Candid & Cinematic",
      desc: "Romantic, fun, and natural photos capturing your real connection, laughter, and love story before the wedding.",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      highlights: [
        "Scenic outdoor Kerala locations or modern studio sets",
        "Natural candid direction with no stiff posing",
        "Multiple outfit changes and style flexibility",
        "High-resolution edited photos ready to share"
      ],
      whatsappMsg: "Hello DecorSpot! I'd love to enquire about a Pre-Wedding / Couple Photoshoot."
    },
    {
      id: "birthday",
      title: "Pre-Birthday Shoot",
      category: "Birthday Magic",
      badge: "Custom Themes",
      desc: "Celebrate your child's 1st, 2nd, or milestone birthday with playful theme setups, fun props, and joyful portraits.",
      image: "prebirthday_toddler.jpg",
      highlights: [
        "Creative themes (balloons, teepee, teddy & vintage setups)",
        "Playful, stress-free session where kids can be themselves",
        "Family, sibling, and cake-cutting photos included",
        "Fast delivery of high-resolution digital pictures"
      ],
      whatsappMsg: "Hello DecorSpot! I'd love to enquire about a Pre-Birthday Shoot."
    },
    {
      id: "commercial",
      title: "Commercial & Product Shoot",
      category: "Brand & Business",
      badge: "Studio 4K Rig",
      desc: "Crisp, professional photography for clothing brands, jewellery, e-commerce products, and executive portraits.",
      image: "commercial_beauty.jpg",
      highlights: [
        "Pro strobe lighting with true-to-life color calibration",
        "Model lookbooks, product flat-lays & catalog shoots",
        "Fast turnaround tailored for online stores & ads",
        "Full commercial usage rights included"
      ],
      whatsappMsg: "Hello DecorSpot! I'd love to enquire about a Commercial / Brand / Product Shoot."
    },
    {
      id: "family",
      title: "Family Portraits",
      category: "Heirloom Stories",
      badge: "Timeless Keepsake",
      desc: "Meaningful portraits bringing parents, children, and grandparents together in genuine, loving moments.",
      image: "family_joy.jpg",
      highlights: [
        "Sessions for both small families and large gatherings",
        "Relaxed, patient pacing for young kids and elders",
        "Framed wall portraits and fine-art album options",
        "Lasting memories you will treasure for years"
      ],
      whatsappMsg: "Hello DecorSpot! I'd love to enquire about a Family Portrait session."
    }
  ],
  photos: [
    { src: "img1.JPG", alt: "Sleeping newborn wrapped in an oat-colored knit blanket", category: "newborn", size: "col-span-7-row-2", caption: "the quiet hour — newborn" },
    { src: "prebirthday_toddler.jpg", alt: "Little girl sitting on wicker chair with sunglasses in outdoor boho teepee set", category: "birthday", size: "col-span-5", caption: "boho explorer — pre-birthday" },
    { src: "maternity_arch.jpg", alt: "Radiant maternity portrait in olive gown with botanical floral arch", category: "maternity", size: "col-span-5", caption: "botanical bloom — maternity" },
    { src: "img2.JPG", alt: "Newborn tiny feet resting softly on an ivory linen blanket", category: "newborn", size: "col-span-5", caption: "soft beginnings — tiny toes" },
    { src: "prebirthday_teddy.jpg", alt: "Giant plush teddy bear and macrame teepee celebration backdrop", category: "birthday", size: "col-span-6", caption: "teddy & teepee magic — pre-birthday" },
    { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80", alt: "Romantic pre-wedding couple embracing in Kerala nature", category: "prewedding", size: "col-span-6", caption: "forever began here — pre-wedding" },
    { src: "prebirthday_cake.jpg", alt: "Bespoke milestone celebration cake with teddy bear toppers and cupcakes", category: "birthday", size: "col-span-6", caption: "sweet milestones — pre-birthday" },
    { src: "img3.JPG", alt: "Swaddled newborn resting peacefully beside delicate florals", category: "newborn", size: "col-span-6", caption: "small wonder — newborn floral" },
    { src: "maternity_studio.jpg", alt: "Minimalist studio maternity portrait in cozy cream knit dress", category: "maternity", size: "col-span-6", caption: "serene anticipation — maternity" },
    { src: "commercial_beauty.jpg", alt: "Editorial commercial brand & cosmetic product styling", category: "commercial", size: "col-span-6", caption: "luxe aesthetics — commercial" },
    { src: "family_joy.jpg", alt: "Joyful family maternity portrait with dad lifting daughter", category: "family", size: "col-span-6", caption: "boundless joy — family" },
    { src: "img5.JPG", alt: "Baby smiling in gentle dream in organic knit bonnet", category: "newborn", size: "col-span-6", caption: "gentle dream — bonnet portrait" },
    { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80", alt: "Pre-wedding cinematic portrait session", category: "prewedding", size: "col-span-6", caption: "golden hour vows — pre-wedding" },
    { src: "img6.JPG", alt: "Mother gently cradling new baby in quiet morning light", category: "newborn", size: "col-span-6", caption: "motherhood quietude" }
  ],
  packages: [
    {
      id: "pkg_theme_mermaid",
      category: "newborn",
      label: "Newborn Theme",
      title: "Little Mermaid Newborn",
      price: "₹4,999",
      image: "pkg_mermaid.jpg",
      desc: "A dreamy ocean fairytale atmosphere crafted with soft coastal tones, warm cozy textures, and matching hand-knitted mermaid costumes — creating peaceful keepsakes for your little sea princess.",
      ctaText: "Book This Theme",
      ctaStyle: "terracotta",
      popular: true
    },
    {
      id: "pkg_theme_embrace",
      category: "family",
      label: "Family & Newborn",
      title: "Parent's Embrace Pose",
      price: "₹4,499",
      image: "pkg_embrace.jpg",
      desc: "An intimate, calm studio atmosphere centered purely around quiet warmth and a parent's gentle embrace — capturing timeless minimalist frames filled with pure love and trust.",
      ctaText: "Book This Theme",
      ctaStyle: "primary",
      popular: false
    },
    {
      id: "pkg_theme_football",
      category: "newborn",
      label: "Newborn Theme",
      title: "Little Champion Football",
      price: "₹5,499",
      image: "pkg_football.jpg",
      desc: "A spirited match-day studio ambience styled with moody arena-toned wood, matching sporty baby jerseys, mini stadium goal decor, and playful football props for future-champion memories.",
      ctaText: "Book This Theme",
      ctaStyle: "primary",
      popular: false
    },
    {
      id: "pkg_theme_orchid",
      category: "newborn",
      label: "Newborn Theme",
      title: "Floral Orchid Nest",
      price: "₹5,499",
      image: "pkg_orchid.jpg",
      desc: "A serene botanical garden mood bathed in gentle daylight, delicate pastel knit wraps, fresh orchid blooms, and rustic natural textures — cradling your baby in soft floral tranquility.",
      ctaText: "Book This Theme",
      ctaStyle: "terracotta",
      popular: true
    },
    {
      id: "pkg_theme_boho_bday",
      category: "birthday",
      label: "Pre-Birthday Theme",
      title: "Outdoor Boho Teepee",
      price: "₹6,999",
      image: "pkg_boho_bday.jpg",
      desc: "A breezy sunlit outdoor celebration filled with warm earthy tones, handcrafted bohemian teepee decor, cozy rattan seating, plush companions, and playful candid smiles.",
      ctaText: "Book This Theme",
      ctaStyle: "terracotta",
      popular: true
    },
    {
      id: "pkg_theme_teddy_bday",
      category: "birthday",
      label: "Pre-Birthday Theme",
      title: "Teddy & Teepee Studio",
      price: "₹6,499",
      image: "pkg_teddy_bday.jpg",
      desc: "A heartwarming storybook birthday ambience inside our studio, blending whimsical macramé teepee decor, cuddly giant teddy props, and relaxed joyful celebration vibes.",
      ctaText: "Book This Theme",
      ctaStyle: "primary",
      popular: false
    },
    {
      id: "pkg_theme_cake_bday",
      category: "birthday",
      label: "Pre-Birthday Theme",
      title: "Sweet Milestone Cake Smash",
      price: "₹7,499",
      image: "pkg_cake_bday.jpg",
      desc: "A joyful, laughter-filled birthday celebration atmosphere complete with coordinated milestone decor, charming party outfits, sweet cake-time styling, and lively candid expressions.",
      ctaText: "Book This Theme",
      ctaStyle: "primary",
      popular: false
    },
    {
      id: "pkg_theme_family",
      category: "family",
      label: "Family Theme",
      title: "Family & Sibling Joy",
      price: "₹6,499",
      image: "pkg_family.jpg",
      desc: "A sunlit, airy studio setting with soft neutral styling and natural movement — bringing parents, kids, and siblings together in genuine laughter and heartfelt closeness.",
      ctaText: "Book This Theme",
      ctaStyle: "primary",
      popular: false
    },
    {
      id: "pkg_theme_maternity",
      category: "maternity",
      label: "Maternity Theme",
      title: "Botanical Arch Maternity",
      price: "₹7,999",
      image: "pkg_maternity.jpg",
      desc: "An enchanting editorial motherhood atmosphere framed by lush bespoke floral arch decor, warm moody studio lighting, and graceful flowing silhouettes celebrating this glowing chapter.",
      ctaText: "Book This Theme",
      ctaStyle: "primary",
      popular: false
    },
    {
      id: "pkg_theme_prewedding",
      category: "prewedding",
      label: "Pre-Wedding Theme",
      title: "Romantic Couple Story",
      price: "₹14,999",
      image: "pkg_prewedding.jpg",
      desc: "A cinematic golden-hour romance atmosphere blending candid laughter, timeless editorial styling, and scenic natural backdrops — capturing effortless chemistry and real emotion together.",
      ctaText: "Book This Theme",
      ctaStyle: "terracotta",
      popular: false
    },
    {
      id: "pkg_theme_commercial",
      category: "commercial",
      label: "Commercial Theme",
      title: "Brand & Editorial Shoot",
      price: "₹8,999",
      image: "pkg_commercial.jpg",
      desc: "A polished high-craft studio production atmosphere with calibrated 4K lighting, styled stone textures, delicate floral accents, and refined art direction tailored to elevate your brand.",
      ctaText: "Book This Theme",
      ctaStyle: "primary",
      popular: false
    }
  ],
  faqs: [
    {
      q: "When should we book?",
      a: "Most families reach out during pregnancy and reserve a date between day 8 and week 10. If your baby is already here, message us—we will always look for a soft landing."
    },
    {
      q: "What happens during a session?",
      a: "We spend around two to three unhurried hours together. There is plenty of time for feeding, settling, cuddling, and changing the rhythm when your baby asks us to."
    },
    {
      q: "Do you photograph older babies?",
      a: "Yes. We love the growing seasons too—from tiny newborn days through sitter sessions and pre-birthday celebrations. Tell us what season you are in and we will suggest the right shape."
    },
    {
      q: "Do you provide newborn wardrobe and dresses?",
      a: "Yes! We provide newborn wardrobe and theme-based baby dresses for photoshoots, along with sanitized organic wraps, handmade mohair bonnets, and theme props. Please note that we do not provide maternity wardrobe."
    },
    {
      q: "Are parents and siblings included?",
      a: "Absolutely. Family bonding is at the heart of DecorSpot 2.0. We guide parents and older siblings into natural, loving cuddles that reveal genuine emotion without awkward posing."
    }
  ]
};

let currentPackageFilter = 'all';

const SCHEMA_VERSION = '4.5';

function isLegacySevenFaqs(faqs) {
  return Array.isArray(faqs) && faqs.length === 7 && faqs.some(f =>
    f && f.q && (
      f.q.includes('What types of photoshoots does DecorSpot 2.0 specialize in') ||
      f.q.includes('Do you undertake commercial and product shoots')
    )
  );
}

function loadConfigFromStorage() {
  try {
    const version = localStorage.getItem('decorspot_schema_version');
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      let parsed = JSON.parse(stored);

      // Preserve existing user customizations while replacing stale 7-question legacy defaults
      const hasValidCustomFaqs = parsed.faqs && Array.isArray(parsed.faqs) && parsed.faqs.length > 0 && !isLegacySevenFaqs(parsed.faqs);
      const userFaqs = hasValidCustomFaqs ? parsed.faqs : DEFAULT_DATA.faqs;
      const userPhotos = (parsed.photos && Array.isArray(parsed.photos) && parsed.photos.length > 0) ? parsed.photos : DEFAULT_DATA.photos;
      const hasCleanThemePackages = parsed.packages && Array.isArray(parsed.packages) && parsed.packages.some(p => p.price && p.image && (p.image.startsWith('pkg_') || p.image.startsWith('data:')));
      const userPackages = (parsed.packages && Array.isArray(parsed.packages) && parsed.packages.length > 0 && (hasCleanThemePackages || version === SCHEMA_VERSION)) ? parsed.packages : DEFAULT_DATA.packages;
      const userServices = (parsed.services && Array.isArray(parsed.services) && parsed.services.length > 0) ? parsed.services : DEFAULT_DATA.services;

      if (version !== SCHEMA_VERSION) {
        parsed = {
          ...DEFAULT_DATA,
          ...parsed,
          studio: { ...DEFAULT_DATA.studio, ...(parsed.studio || {}) },
          contact: { ...DEFAULT_DATA.contact, ...(parsed.contact || {}) },
          services: userServices,
          photos: userPhotos,
          packages: userPackages,
          faqs: userFaqs
        };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
          localStorage.setItem('decorspot_schema_version', SCHEMA_VERSION);
        } catch(e) {}
      }

      return {
        studioName: parsed.studio?.name || DEFAULT_DATA.studio.name,
        studioSubtitle: parsed.studio?.subtitle || DEFAULT_DATA.studio.subtitle,
        heroEyebrow: parsed.studio?.heroEyebrow || DEFAULT_DATA.studio.heroEyebrow,
        heroTagline: parsed.studio?.heroTagline || DEFAULT_DATA.studio.heroTagline,
        heroDesc: parsed.studio?.heroDesc || DEFAULT_DATA.studio.heroDesc,
        bookingNote: parsed.studio?.bookingNote || DEFAULT_DATA.studio.bookingNote,
        whatsappNumber: parsed.contact?.waNumber || DEFAULT_DATA.contact.waNumber,
        whatsappCleanNumber: parsed.contact?.waCleanNumber || DEFAULT_DATA.contact.waCleanNumber,
        email: parsed.contact?.email || DEFAULT_DATA.contact.email,
        defaultWhatsAppMessage: parsed.contact?.waDefaultMsg || DEFAULT_DATA.contact.waDefaultMsg,
        instagramUrl: parsed.contact?.instaUrl || DEFAULT_DATA.contact.instaUrl,
        instagramTag: parsed.contact?.instaHandle || DEFAULT_DATA.contact.instaHandle,
        city: parsed.contact?.locationDisplay || DEFAULT_DATA.contact.locationDisplay,
        googleMapsUrl: parsed.contact?.mapsUrl || DEFAULT_DATA.contact.mapsUrl,
        features: parsed.studio?.features || DEFAULT_DATA.studio.features,
        services: userServices,
        photos: userPhotos,
        packages: userPackages,
        faqs: userFaqs
      };
    }
  } catch (e) {
    console.warn('Failed to load config from storage:', e);
  }
  return {
    studioName: DEFAULT_DATA.studio.name,
    studioSubtitle: DEFAULT_DATA.studio.subtitle,
    heroEyebrow: DEFAULT_DATA.studio.heroEyebrow,
    heroTagline: DEFAULT_DATA.studio.heroTagline,
    heroDesc: DEFAULT_DATA.studio.heroDesc,
    bookingNote: DEFAULT_DATA.studio.bookingNote,
    whatsappNumber: DEFAULT_DATA.contact.waNumber,
    whatsappCleanNumber: DEFAULT_DATA.contact.waCleanNumber,
    email: DEFAULT_DATA.contact.email,
    defaultWhatsAppMessage: DEFAULT_DATA.contact.waDefaultMsg,
    instagramUrl: DEFAULT_DATA.contact.instaUrl,
    instagramTag: DEFAULT_DATA.contact.instaHandle,
    city: DEFAULT_DATA.contact.locationDisplay,
    googleMapsUrl: DEFAULT_DATA.contact.mapsUrl,
    features: DEFAULT_DATA.studio.features,
    services: DEFAULT_DATA.services,
    photos: DEFAULT_DATA.photos,
    packages: DEFAULT_DATA.packages,
    faqs: DEFAULT_DATA.faqs
  };
}

let DECORS_CONFIG = loadConfigFromStorage();

/**
 * Resolves local image/asset paths whether the page is at root or in a subfolder (e.g. /services/, /gallery/)
 */
function getAssetPath(url) {
  if (!url) return '';
  // If external URL or data URI, return as-is
  if (/^(?:https?:)?\/\/|^data:/i.test(url)) {
    return url;
  }

  // Detect if current document is served from a subfolder
  const isSubfolder = document.querySelector('link[href^="../"]') !== null ||
                      document.querySelector('script[src^="../"]') !== null ||
                      (typeof window !== 'undefined' && window.location.pathname && (
                        /\/(?:services|gallery|packages)\//i.test(window.location.pathname) ||
                        /\/(?:services|gallery|packages)$/i.test(window.location.pathname)
                      ));

  if (isSubfolder) {
    if (url.startsWith('../')) return url;
    if (url.startsWith('./')) return '../' + url.slice(2);
    if (url.startsWith('/')) return '..' + url;
    return '../' + url;
  } else {
    // Root level page
    if (url.startsWith('../')) return url.slice(3);
    if (url.startsWith('./')) return url.slice(2);
    if (url.startsWith('/')) return url.slice(1);
    return url;
  }
}

/**
 * Builds a valid WhatsApp redirection link with optional custom encoded text
 */
function getWhatsAppRedirectUrl(customMessage) {
  const msg = customMessage || DECORS_CONFIG.defaultWhatsAppMessage;
  return `https://wa.me/${DECORS_CONFIG.whatsappCleanNumber}?text=${encodeURIComponent(msg)}`;
}

/**
 * Navigation & Mobile Drawer
 */
/**
 * Remove any hash from the browser address bar without triggering a reload
 */
function removeHashFromUrl() {
  if (window.location.hash) {
    try {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch (e) {
      // In case of restricted environment
    }
  }
}

/**
 * Smoothly scrolls to a target section or page top without leaving #hash in the URL
 */
function scrollToSection(targetId) {
  if (!targetId || targetId === 'top') {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    removeHashFromUrl();
    return;
  }

  const targetEl = document.getElementById(targetId) || document.querySelector(`[name="${targetId}"]`);
  if (targetEl) {
    const header = document.querySelector('.site-header');
    const headerHeight = header ? header.offsetHeight : 70;
    const targetTop = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth'
    });
    removeHashFromUrl();
  }
}

/**
 * Navigation & Mobile Drawer with URL hash stripping
 */
function setupNavigation() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const menuDrawer = document.getElementById("mobileMenuDrawer");

  if (menuBtn && menuDrawer) {
    menuBtn.addEventListener("click", () => {
      const isOpen = menuDrawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", isOpen);
      if (isOpen) {
        menuBtn.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>`;
      } else {
        menuBtn.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="4" y1="12" x2="20" y2="12"></line>
            <line x1="4" y1="6" x2="20" y2="6"></line>
            <line x1="4" y1="18" x2="20" y2="18"></line>
          </svg>`;
      }
    });
  }

  // Intercept all in-page hash links (nav items, logo, CTAs, footer links)
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const rawHref = link.getAttribute('href');
    if (!rawHref || rawHref === '#' || rawHref.startsWith('https://wa.me')) return;

    const targetId = rawHref.substring(1);
    if (!targetId) return;

    e.preventDefault();

    // Close mobile menu if open
    if (menuDrawer && menuDrawer.classList.contains("open")) {
      menuDrawer.classList.remove("open");
      if (menuBtn) {
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="4" y1="12" x2="20" y2="12"></line>
            <line x1="4" y1="6" x2="20" y2="6"></line>
            <line x1="4" y1="18" x2="20" y2="18"></line>
          </svg>`;
      }
    }

    scrollToSection(targetId);
  });
}

/**
 * Monitors active section while scrolling, highlights nav links,
 * and ensures the URL hash is removed when scrolling or selecting sections.
 */
function setupScrollSpyAndHashCleaner() {
  // If the page was loaded with a hash in URL, smoothly scroll to it and remove the hash
  if (window.location.hash) {
    const initialId = window.location.hash.substring(1);
    if (initialId) {
      setTimeout(() => {
        scrollToSection(initialId);
      }, 100);
    }
    removeHashFromUrl();
  }

  // Guard against any external or popstate hash change
  window.addEventListener('hashchange', removeHashFromUrl);
  window.addEventListener('popstate', removeHashFromUrl);

  const sectionIds = ['story', 'services', 'gallery', 'packages', 'faq', 'enquire'];
  const sections = sectionIds
    .map(id => document.getElementById(id))
    .filter(Boolean);

  const desktopNavLinks = document.querySelectorAll('.desktop-nav .nav-item');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function updateActiveNav(activeId) {
    desktopNavLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${activeId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    mobileNavLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${activeId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Keep URL clean whenever another section appears
    removeHashFromUrl();
  }

  let isScrolling = false;
  window.addEventListener('scroll', () => {
    removeHashFromUrl();

    if (!isScrolling) {
      window.requestAnimationFrame(() => {
        const scrollPosition = window.pageYOffset + 140;

        let currentSectionId = '';
        for (let i = sections.length - 1; i >= 0; i--) {
          const section = sections[i];
          if (section.offsetTop <= scrollPosition) {
            currentSectionId = section.id;
            break;
          }
        }

        updateActiveNav(currentSectionId);
        isScrolling = false;
      });
      isScrolling = true;
    }
  }, { passive: true });
}

/**
 * Sticky Header Scroll State
 */
function setupHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const checkScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", checkScroll, { passive: true });
  checkScroll();
}

/**
 * FAQ Accordion Behavior
 */
function setupFAQAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const btn = item.querySelector(".faq-question-btn");
    if (!btn) return;

    btn.onclick = () => {
      const isActive = item.classList.contains("active");

      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
          const toggleCircle = otherItem.querySelector(".faq-toggle-circle");
          if (toggleCircle) toggleCircle.innerHTML = `+`;
        }
      });

      if (isActive) {
        item.classList.remove("active");
        btn.querySelector(".faq-toggle-circle").innerHTML = `+`;
      } else {
        item.classList.add("active");
        btn.querySelector(".faq-toggle-circle").innerHTML = `−`;
      }
    };
  });
}

/**
 * Gallery Categorization & Lightbox
 */
function setupGalleryFiltersAndLightbox() {
  const filterBtns = document.querySelectorAll(".gallery-filters .filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  const modal = document.getElementById("lightboxModal");
  const modalImg = document.getElementById("lightboxImg");
  const modalCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxCloseBtn");

  filterBtns.forEach(btn => {
    btn.onclick = () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      galleryItems.forEach(item => {
        const category = item.getAttribute("data-category");
        if (filterValue === "all" || category === filterValue || (filterValue === "family" && (category === "family" || category === "details"))) {
          item.style.display = "";
        } else {
          item.style.display = "none";
        }
      });
    };
  });

  galleryItems.forEach(item => {
    item.onclick = () => {
      const img = item.querySelector(".gallery-img");
      const caption = item.querySelector(".gallery-caption span");
      if (img && modal && modalImg) {
        modalImg.src = img.src;
        modalImg.alt = img.alt || "DecorSpot Photography";
        if (modalCaption && caption) {
          modalCaption.textContent = caption.textContent;
        }
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    };
  });

  const closeModal = () => {
    if (modal) {
      modal.classList.remove("active");
      document.body.style.overflow = "";
    }
  };

  if (closeBtn) closeBtn.onclick = closeModal;
  if (modal) {
    modal.onclick = (e) => {
      if (e.target === modal) closeModal();
    };
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("active")) {
      closeModal();
    }
  });
}

/**
 * Packages Category Filter setup
 */
function setupPackageFilters() {
  const filterBtns = document.querySelectorAll(".package-filter-btn");
  filterBtns.forEach(btn => {
    btn.onclick = () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentPackageFilter = btn.getAttribute("data-pkg-filter");
      renderPackages(DECORS_CONFIG.packages, currentPackageFilter);
    };
  });
}

/**
 * Interactive Enquiry Form with WhatsApp Direct Hand-off & LocalStorage Lead Tracking
 */
function setupEnquiryForm() {
  const form = document.getElementById("enquiryForm");
  const successState = document.getElementById("enquirySuccessState");
  const sendAnotherBtn = document.getElementById("sendAnotherBtn");
  const whatsappSubmitBtn = document.getElementById("whatsappSubmitBtn");

  if (!form) return;

  const phoneInputEl = document.getElementById("parentPhone");
  if (phoneInputEl) {
    phoneInputEl.addEventListener("keydown", (e) => {
      // Disallow exponential characters and signs permitted in standard number inputs
      if (["e", "E", "+", "-", "."].includes(e.key)) {
        e.preventDefault();
      }
    });
  }

  function recordLead(name, phone, session, notes) {
    try {
      const existing = JSON.parse(localStorage.getItem(ENQUIRIES_KEY) || '[]');
      const newLead = {
        id: 'lead_' + Date.now(),
        name,
        phone: phone || '',
        session,
        notes: notes || '',
        date: new Date().toLocaleString(),
        status: 'new'
      };
      existing.unshift(newLead);
      localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(existing));
      window.dispatchEvent(new CustomEvent('decorspot-lead-added', { detail: newLead }));
    } catch (e) {
      console.warn('Could not record lead:', e);
    }
  }

  // Handle "Submit & Send via WhatsApp" button
  if (whatsappSubmitBtn) {
    whatsappSubmitBtn.onclick = (e) => {
      e.preventDefault();
      const name = document.getElementById("parentName").value.trim();
      const phoneInput = document.getElementById("parentPhone");
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const session = document.getElementById("sessionType").value;
      const notes = document.getElementById("parentNotes") ? document.getElementById("parentNotes").value.trim() : "";

      if (!name) {
        alert("Please enter your name to connect on WhatsApp.");
        document.getElementById("parentName").focus();
        return;
      }

      recordLead(name, phone, session, notes);

      let message = `Hello DecorSpot Studio! 👋 My name is ${name}. I am inquiring about a "${session}".`;
      if (phone) message += ` My contact number is ${phone}.`;
      if (notes) message += ` Note / Preferred Date: ${notes}`;

      const waUrl = getWhatsAppRedirectUrl(message);
      window.open(waUrl, "_blank", "noopener,noreferrer");

      form.style.display = "none";
      if (successState) successState.style.display = "flex";
    };
  }

  // Handle standard "Start the conversation" form submit
  form.onsubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById("parentName").value.trim();
    const phoneInput = document.getElementById("parentPhone");
    const phone = phoneInput ? phoneInput.value.trim() : "";
    const session = document.getElementById("sessionType").value;
    const notes = document.getElementById("parentNotes") ? document.getElementById("parentNotes").value.trim() : "";

    recordLead(name, phone, session, notes);

    form.style.display = "none";
    if (successState) {
      successState.style.display = "flex";
      const successWaLink = document.getElementById("successWhatsAppLink");
      if (successWaLink) {
        let message = `Hello DecorSpot Studio! My name is ${name}. I am inquiring about a "${session}".`;
        if (phone) message += ` My contact: ${phone}.`;
        if (notes) message += ` Notes: ${notes}`;
        successWaLink.href = getWhatsAppRedirectUrl(message);
      }
    }
  };

  if (sendAnotherBtn) {
    sendAnotherBtn.onclick = () => {
      form.reset();
      form.style.display = "block";
      if (successState) successState.style.display = "none";
    };
  }
}

/**
 * Instagram Tag Clipboard & Redirection
 */
function setupInstagramCopy() {
  const instaPills = document.querySelectorAll(".insta-tag-pill, .copy-insta-trigger");

  instaPills.forEach(pill => {
    pill.onclick = () => {
      navigator.clipboard.writeText(DECORS_CONFIG.instagramTag).then(() => {
        showToast(`Copied Instagram Tag: ${DECORS_CONFIG.instagramTag}`);
      }).catch(() => {
        showToast(`Instagram: ${DECORS_CONFIG.instagramTag}`);
      });
    };
  });
}

function showToast(message) {
  let toast = document.getElementById("toastNotice");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toastNotice";
    toast.className = "toast-notice";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

/**
 * Renders Studio Services (All Types of Photoshoots)
 */
function renderServices(services) {
  const grid = document.getElementById('servicesGrid');
  if (!grid || !services || !services.length) return;

  grid.innerHTML = services.map(svc => `
    <article class="service-card" data-service-id="${svc.id}">
      <div class="service-card-media">
        <img src="${getAssetPath(svc.image)}" alt="${svc.title}" class="service-card-img" loading="lazy" onerror="this.src='${getAssetPath('img1.JPG')}'" />
        <span class="service-badge-pill">${svc.category || 'Specialization'}</span>
        ${svc.badge ? `<span class="service-tag-pill">${svc.badge}</span>` : ''}
      </div>
      <div class="service-card-content">
        <div>
          <h3 class="service-card-title">${svc.title}</h3>
          <p class="service-card-desc">${svc.desc}</p>
          <ul class="service-card-highlights">
            ${(svc.highlights || []).map(h => `
              <li>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>${h}</span>
              </li>
            `).join('')}
          </ul>
        </div>
        <a href="${getWhatsAppRedirectUrl(svc.whatsappMsg || `Hello DecorSpot! I'd love to enquire about ${svc.title}.`)}" target="_blank" rel="noopener noreferrer" class="btn-primary-whatsapp service-card-cta">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
          </svg>
          <span>Enquire for ${svc.title.split(' ')[0]}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="7" y1="17" x2="17" y2="7"></line>
            <polyline points="7 7 17 7 17 17"></polyline>
          </svg>
        </a>
      </div>
    </article>
  `).join('');
}

/**
 * Renders Gallery Photos
 */
function renderGallery(photos) {
  const grid = document.querySelector('.gallery-grid');
  if (!grid || !photos || !photos.length) return;

  grid.innerHTML = photos.map(photo => `
    <figure class="gallery-item ${photo.size || 'col-span-6'}" data-category="${photo.category || 'newborn'}">
      <img src="${getAssetPath(photo.src)}" alt="${photo.alt || 'DecorSpot Photography'}" class="gallery-img" loading="lazy" onerror="this.src='${getAssetPath('img1.JPG')}'" />
      <div class="gallery-vignette"></div>
      <figcaption class="gallery-caption">
        <span>${photo.caption || 'untitled story'}</span>
      </figcaption>
    </figure>
  `).join('');

  setupGalleryFiltersAndLightbox();
}

/**
 * Renders Theme-Based Packages
 */
function renderPackages(packages) {
  const container = document.getElementById('packagesListGrid') || document.querySelector('#packages .process-grid');
  if (!container || !packages || !packages.length) return;

  container.innerHTML = packages.map(pkg => {
    const priceDisplay = pkg.price || '₹4,999';
    const bookMsg = `Hello DecorSpot Studio! I need to book the "${pkg.title}" theme package (${priceDisplay}). Please share available dates and booking details.`;
    const offerMsg = `Hello DecorSpot Studio! I'd love to enquire for the best offers and custom options for the "${pkg.title}" theme.`;

    return `
      <article class="package-card ${pkg.popular ? 'popular' : ''}">
        <div class="package-card-media">
          <img src="${getAssetPath(pkg.image || 'img1.JPG')}" alt="${pkg.title}" class="package-card-img" loading="lazy" onerror="this.src='${getAssetPath('img1.JPG')}'" />
          <span class="package-card-badge">${pkg.label || 'Theme'}</span>
          ${pkg.popular ? '<span class="package-card-popular-tag">Popular Theme</span>' : ''}
        </div>
        <div class="package-card-body">
          <div>
            <div class="package-card-top-row">
              <h3 class="package-card-title">${pkg.title}</h3>
              <div class="package-price-tag">
                <span class="package-price-amount">${priceDisplay}</span>
              </div>
            </div>
            <p class="package-card-desc">${pkg.desc}</p>
          </div>
          <div class="package-card-footer">
            <a href="${getWhatsAppRedirectUrl(bookMsg)}" target="_blank" rel="noopener noreferrer" class="btn-primary-whatsapp ${pkg.ctaStyle === 'terracotta' ? 'btn-terracotta' : ''}" style="width: 100%; justify-content: center; font-size: 0.88rem; padding: 12px 18px;">
              <span>${pkg.ctaText || 'Book This Theme'}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
            </a>
            <a href="${getWhatsAppRedirectUrl(offerMsg)}" target="_blank" rel="noopener noreferrer" class="btn-offer-enquiry">
              <span>Enquire for Best Offers</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Enable click-to-zoom lightbox on theme images
  const modal = document.getElementById('lightboxModal');
  const modalImg = document.getElementById('lightboxImg');
  const modalCaption = document.getElementById('lightboxCaption');
  if (modal && modalImg) {
    container.querySelectorAll('.package-card-img').forEach((img, i) => {
      img.addEventListener('click', () => {
        modalImg.src = img.src;
        modalImg.alt = img.alt;
        if (modalCaption && packages[i]) {
          modalCaption.textContent = `${packages[i].title} — ${packages[i].price || ''}`;
        }
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });
  }
}

/**
 * Renders FAQs
 */
function renderFAQs(faqs) {
  const faqList = document.querySelector('.faq-list');
  if (!faqList || !faqs || !faqs.length) return;

  faqList.innerHTML = faqs.map((faq, idx) => `
    <div class="faq-item ${idx === 0 ? 'active' : ''}">
      <button type="button" class="faq-question-btn" aria-expanded="${idx === 0 ? 'true' : 'false'}">
        <span class="faq-question-text">${faq.q}</span>
        <span class="faq-toggle-circle">${idx === 0 ? '−' : '+'}</span>
      </button>
      <div class="faq-answer-wrap">
        <p class="faq-answer-text">${faq.a}</p>
      </div>
    </div>
  `).join('');

  setupFAQAccordion();
}

/**
 * Renders Safety & Trust Features
 */
function renderSafetyFeatures(features) {
  const banner = document.querySelector('.safety-highlight-banner');
  if (!banner || !features) return;

  const items = [];
  if (features.sanitized) items.push({ icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', text: 'Hospital-grade sanitized wraps & baby props' });
  if (features.climate) items.push({ icon: 'M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z', text: 'Cozy 28°C climate-controlled newborn suite' });
  if (features.babyLed) items.push({ icon: 'M12 6v6l4 2', text: 'Never rushed — 100% baby-led sessions' });
  if (features.wardrobe) items.push({ icon: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', text: 'Curated luxury wardrobe & heirloom props' });
  if (features.albums) items.push({ icon: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20', text: 'Handcrafted premium keepsake albums' });
  if (features.commercialRig) items.push({ icon: 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6', text: 'Commercial 4K strobe lighting & cyclorama' });
  if (features.outdoorSets) items.push({ icon: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z', text: 'Romantic outdoor pre-wedding & couple sets' });

  if (items.length > 0) {
    banner.innerHTML = items.map(item => `
      <div class="safety-item">
        <svg class="safety-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="${item.icon}"></path>
        </svg>
        <span>${item.text}</span>
      </div>
    `).join('');
  }
}

/**
 * Applies Global Config to all DOM elements
 */
function applyConfigToDOM() {
  const config = DECORS_CONFIG;

  document.querySelectorAll('.brand-title').forEach(el => el.textContent = config.studioName + ' ');
  document.querySelectorAll('.brand-subtitle').forEach(el => el.textContent = config.studioSubtitle);
  document.querySelectorAll('.footer-brand-title').forEach(el => el.textContent = config.studioName.toLowerCase());
  document.querySelectorAll('.footer-brand-sub').forEach(el => el.textContent = config.studioSubtitle);

  const heroEyebrow = document.querySelector('.hero-eyebrow');
  if (heroEyebrow && config.heroEyebrow) heroEyebrow.textContent = config.heroEyebrow;

  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle && config.heroTagline) {
    let cleanTagline = config.heroTagline.replace(/,([^\s\n])/g, ', $1');
    if (cleanTagline.includes('\n')) {
      heroTitle.innerHTML = cleanTagline.replace(/\n+/g, '<br>');
    } else if (cleanTagline.includes(',')) {
      heroTitle.innerHTML = cleanTagline.replace(/,\s*/, ',<br>');
    } else {
      heroTitle.textContent = cleanTagline;
    }
  }

  const heroBody = document.querySelector('.hero-body');
  if (heroBody) heroBody.textContent = config.heroDesc;

  const bookingNote = document.querySelector('.hero-booking-note span:last-child');
  if (bookingNote) bookingNote.textContent = config.bookingNote;

  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link => {
    const isGeneralEnquiry =
      link.matches('.btn-nav-whatsapp, .mobile-whatsapp-btn, #heroWhatsAppBtn, .btn-enquire-whatsapp, #floatingWhatsAppBtn');
    if (isGeneralEnquiry) {
      link.href = getWhatsAppRedirectUrl();
    } else if (config.whatsappCleanNumber) {
      link.href = link.href.replace(/^https:\/\/wa\.me\/\d+/, `https://wa.me/${config.whatsappCleanNumber}`);
    }
  });

  if (config.whatsappNumber) {
    document.querySelectorAll('.social-stat-item span').forEach(el => {
      if (el.textContent.trim().startsWith('WhatsApp:')) {
        el.textContent = `WhatsApp: ${config.whatsappNumber}`;
      }
    });
    document.querySelectorAll('.footer-bottom-bar a[href^="https://wa.me/"]').forEach(el => {
      el.textContent = config.whatsappNumber;
    });
  }

  if (config.email) {
    document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
      link.href = `mailto:${config.email}`;
      if (link.closest('.footer-bottom-bar')) {
        link.textContent = config.email;
      } else {
        const span = link.querySelector('span');
        if (span) span.textContent = config.email;
      }
    });
  }

  document.querySelectorAll('a[href*="instagram.com"]').forEach(link => {
    link.href = config.instagramUrl;
  });

  document.querySelectorAll('.insta-handle-text, .footer-link[href*="instagram"], .footer-bottom-bar a[href*="instagram.com"]').forEach(el => {
    if (el.textContent.includes('@')) el.textContent = config.instagramTag;
  });

  document.querySelectorAll('.btn-enquire-insta span').forEach(el => {
    el.textContent = `Visit Instagram (${config.instagramTag})`;
  });

  // Footer full location text
  document.querySelectorAll('.footer-location-text').forEach(el => {
    el.textContent = config.city;
  });

  // Top social proof bar location: clean, compact display (never overwrite .stat-dot)
  document.querySelectorAll('.social-location-text').forEach(el => {
    let display = 'Randarkara, Muvattupuzha ↗';
    if (config.city && !config.city.includes('Parolil')) {
      display = config.city.split(',').slice(0, 2).join(',').trim() + ' ↗';
    }
    el.textContent = display;
  });

  // Enquire button text
  document.querySelectorAll('.enquire-maps-text').forEach(el => {
    el.textContent = 'Find Studio on Google Maps ↗';
  });

  // All Google Maps Links
  document.querySelectorAll('a[href*="maps.google.com"], a[href*="maps.app.goo.gl"], a.footer-location-link, a.social-location-link, #enquireMapsBtn, .footer-maps-bottom-link').forEach(link => {
    link.href = config.googleMapsUrl;
  });

  renderServices(config.services);
  renderGallery(config.photos);
  renderPackages(config.packages, currentPackageFilter);
  renderFAQs(config.faqs);
  renderSafetyFeatures(config.features);
}

// Listen for updates from other tabs
window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY) {
    DECORS_CONFIG = loadConfigFromStorage();
    applyConfigToDOM();
  }
});

// Listen for same-tab updates from Admin Panel
window.addEventListener('decorspot-data-updated', () => {
  DECORS_CONFIG = loadConfigFromStorage();
  applyConfigToDOM();
});

// Document ready initialization
async function syncFromServerIfAvailable() {
  if (window.location.protocol.startsWith('http')) {
    try {
      const res = await fetch('/api/data?t=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        const serverData = await res.json();
        if (serverData && typeof serverData === 'object' && Array.isArray(serverData.services)) {
          let localTs = 0;
          try {
            const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
            localTs = existing._updatedAt || 0;
          } catch (e) {}
          const serverTs = serverData._updatedAt || 0;

          if (!localStorage.getItem(STORAGE_KEY) || serverTs >= localTs) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(serverData));
            localStorage.setItem('decorspot_schema_version', SCHEMA_VERSION);
            DECORS_CONFIG = loadConfigFromStorage();
            applyConfigToDOM();
          }
        }
      }
    } catch (e) {}
  }
}

function initDecorSpot() {
  DECORS_CONFIG = loadConfigFromStorage();
  applyConfigToDOM();
  syncFromServerIfAvailable();
  setupNavigation();
  setupScrollSpyAndHashCleaner();
  setupPackageFilters();
  setupFAQAccordion();
  setupGalleryFiltersAndLightbox();
  setupEnquiryForm();
  setupInstagramCopy();
  setupHeaderScroll();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initDecorSpot);
} else {
  initDecorSpot();
}

// Clean .html extension from URL in browser address bar (when on HTTP/HTTPS)
try {
  if (window.location.protocol.startsWith('http') && window.location.pathname.endsWith('.html')) {
    const clean = window.location.pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
    if (clean && clean !== window.location.pathname) {
      window.history.replaceState(null, '', clean + window.location.search + window.location.hash);
    }
  }
} catch(e) {}
