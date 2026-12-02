/**
 * DECORSPOT 2.0 — Studio Admin CMS Engine
 * Handles customer inquiries, photoshoot services, gallery photos, packages, studio info, and backups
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

let currentData = { ...DEFAULT_DATA };
let selectedFiles = [];
let selectedImagesQueue = [];
let currentCategoryFilter = 'all';

const SCHEMA_VERSION = '4.4';

function loadData() {
  try {
    const version = localStorage.getItem('decorspot_schema_version');
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);

      // Preserve existing user customizations
      const userFaqs = (parsed.faqs && Array.isArray(parsed.faqs) && parsed.faqs.length > 0) ? parsed.faqs : DEFAULT_DATA.faqs;
      const userPhotos = (parsed.photos && Array.isArray(parsed.photos) && parsed.photos.length > 0) ? parsed.photos : DEFAULT_DATA.photos;
      const hasCleanThemePackages = parsed.packages && Array.isArray(parsed.packages) && parsed.packages.some(p => p.price && p.image && (p.image.startsWith('pkg_') || p.image.startsWith('data:')));
      const userPackages = (hasCleanThemePackages || version === SCHEMA_VERSION) ? parsed.packages : DEFAULT_DATA.packages;
      const userServices = (parsed.services && Array.isArray(parsed.services) && parsed.services.length > 0) ? parsed.services : DEFAULT_DATA.services;

      currentData = {
        _updatedAt: parsed._updatedAt || 0,
        studio: { ...DEFAULT_DATA.studio, ...(parsed.studio || {}) },
        contact: { ...DEFAULT_DATA.contact, ...(parsed.contact || {}) },
        services: userServices,
        photos: userPhotos,
        packages: userPackages,
        faqs: userFaqs
      };

      if (version !== SCHEMA_VERSION) {
        if (!currentData.studio.heroTagline || currentData.studio.heroTagline.includes("Gentle beginnings")) {
          currentData.studio.heroTagline = DEFAULT_DATA.studio.heroTagline;
          currentData.studio.heroEyebrow = DEFAULT_DATA.studio.heroEyebrow;
          currentData.studio.heroDesc = DEFAULT_DATA.studio.heroDesc;
          currentData.studio.subtitle = DEFAULT_DATA.studio.subtitle;
        }

        // Auto-migrate location if old location was stored
        if (!currentData.contact.locationDisplay || !currentData.contact.locationDisplay.includes("Parolil") || !currentData.contact.mapsUrl || currentData.contact.mapsUrl.includes("L9ShESgWo64TBaLZA")) {
          currentData.contact.locationDisplay = DEFAULT_DATA.contact.locationDisplay;
          currentData.contact.mapsUrl = DEFAULT_DATA.contact.mapsUrl;
        }
        if (!currentData.studio.heroDesc || !currentData.studio.heroDesc.includes("Parolil")) {
          currentData.studio.heroDesc = DEFAULT_DATA.studio.heroDesc;
        }
        // Auto-migrate default WhatsApp message
        if (!currentData.contact.waDefaultMsg || currentData.contact.waDefaultMsg.includes("newborn") || currentData.contact.waDefaultMsg.includes("booking a photoshoot session")) {
          currentData.contact.waDefaultMsg = DEFAULT_DATA.contact.waDefaultMsg;
        }
      }

      localStorage.setItem('decorspot_schema_version', SCHEMA_VERSION);
    } else {
      currentData = JSON.parse(JSON.stringify(DEFAULT_DATA));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(currentData));
      localStorage.setItem('decorspot_schema_version', SCHEMA_VERSION);
    }
  } catch (e) {
    console.warn('Failed to parse admin data:', e);
    currentData = JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  applyDataToForm();
  renderLeads();
  renderServices();
  renderPhotoGrid();
  renderPackages();
  renderFaqs();
}

async function saveData(silent = false) {
  currentData._updatedAt = Date.now();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentData));
    localStorage.setItem('decorspot_schema_version', SCHEMA_VERSION);
  } catch (e) {
    showToast('Storage quota reached — try choosing a smaller image file.', 'error');
    console.warn('localStorage save error:', e);
  }

  window.dispatchEvent(new CustomEvent('decorspot-data-updated', { detail: currentData }));

  // Live Server persistence (POST /api/data)
  if (window.location.protocol.startsWith('http')) {
    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentData)
      });
      if (res.status === 401) {
        showToast('Session expired. Please sign in again to save changes to the server.', 'error');
        showLogin();
        return;
      }
      if (res.status === 503) {
        const errData = await res.json().catch(() => ({}));
        if (errData.needsCloudStorage) {
          if (!silent) showToast('Saved in this browser. Add KV_REST_API_URL & KV_REST_API_TOKEN on Vercel to sync live to all visitors.', 'info');
          return;
        }
      }
      if (res.ok) {
        if (!silent) showToast('✓ Live server & website updated!', 'success');
        return;
      }
    } catch (e) {
      // Static server (e.g. Live Server / GitHub Pages)
    }
  }
  if (!silent) showToast('Settings saved & synced to live website!', 'success');
}

async function syncFromServerIfAvailable() {
  if (window.location.protocol.startsWith('http')) {
    try {
      const res = await fetch('/api/data?t=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        const serverData = await res.json();
        if (serverData && typeof serverData === 'object' && Array.isArray(serverData.services)) {
          const localTs = currentData._updatedAt || 0;
          const serverTs = serverData._updatedAt || 0;
          if (!localStorage.getItem(STORAGE_KEY) || serverTs > localTs) {
            currentData = serverData;
            try {
              localStorage.setItem(STORAGE_KEY, JSON.stringify(currentData));
              localStorage.setItem('decorspot_schema_version', SCHEMA_VERSION);
            } catch (e) {}
            applyDataToForm();
            renderPhotoGrid();
            renderServices();
            renderPackages();
            renderFaqs();
          }
        }
      }
    } catch (e) {}
  }
}

function applyDataToForm() {
  // Studio Details
  document.getElementById('studioName').value = currentData.studio.name || '';
  document.getElementById('studioSubtitle').value = currentData.studio.subtitle || '';
  document.getElementById('heroEyebrow').value = currentData.studio.heroEyebrow || '';
  document.getElementById('heroTagline').value = currentData.studio.heroTagline || '';
  document.getElementById('heroDesc').value = currentData.studio.heroDesc || '';
  document.getElementById('bookingNote').value = currentData.studio.bookingNote || '';

  // Amenities
  const f = currentData.studio.features || {};
  document.getElementById('featSanitized').checked = !!f.sanitized;
  document.getElementById('featClimate').checked = !!f.climate;
  document.getElementById('featBabyLed').checked = !!f.babyLed;
  document.getElementById('featWardrobe').checked = !!f.wardrobe;
  document.getElementById('featAlbums').checked = !!f.albums;
  document.getElementById('featCommercialRig').checked = !!f.commercialRig;
  document.getElementById('featOutdoorSets').checked = !!f.outdoorSets;

  // Contact (WhatsApp Integration)
  const waNumEl = document.getElementById('waNumber');
  const waCleanEl = document.getElementById('waCleanNumber');
  const waMsgEl = document.getElementById('waDefaultMsg');
  if (waNumEl) waNumEl.value = currentData.contact.waNumber || '';
  if (waCleanEl) waCleanEl.value = currentData.contact.waCleanNumber || '';
  if (waMsgEl) waMsgEl.value = currentData.contact.waDefaultMsg || '';
}

/**
 * TAB 1: Leads & Inquiries
 */
function renderLeads() {
  let leads = [];
  try {
    leads = JSON.parse(localStorage.getItem(ENQUIRIES_KEY) || '[]');
  } catch (e) {
    leads = [];
  }

  const tbody = document.getElementById('leadsTableBody');
  const badge = document.getElementById('leadsCountBadge');
  if (badge) badge.textContent = leads.length;

  if (!tbody) return;

  if (leads.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align:center;padding:32px;color:var(--color-text-muted);">
          No inquiries yet. When clients submit the enquiry form on your website, their contact details and notes will appear right here!
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = leads.map((lead, idx) => {
    const cleanPhone = (lead.phone || '').replace(/[^0-9]/g, '');
    const waReplyMsg = `Hello ${lead.name}! Thank you for reaching out to DecorSpot 2.0 regarding your ${lead.session}. We would love to discuss dates and details!`;
    const waLink = cleanPhone ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(waReplyMsg)}` : `https://wa.me/${currentData.contact.waCleanNumber}`;

    return `
      <tr>
        <td><strong>${lead.name}</strong></td>
        <td><span style="font-size:0.82rem;background:rgba(37,63,53,0.08);padding:3px 8px;border-radius:6px;">${lead.session}</span></td>
        <td>
          ${lead.phone ? `<a href="${waLink}" target="_blank" style="color:var(--color-primary);font-weight:600;text-decoration:underline;">${lead.phone}</a>` : '<span style="color:var(--color-text-light);">Not provided</span>'}
        </td>
        <td><span style="font-size:0.82rem;color:var(--color-text-muted);">${lead.notes || '—'}</span></td>
        <td><span style="font-size:0.75rem;font-family:var(--font-mono);">${lead.date}</span></td>
        <td>
          <select class="admin-select lead-status-select" data-lead-idx="${idx}" style="padding:4px 8px;font-size:0.78rem;width:auto;">
            <option value="new" ${lead.status === 'new' ? 'selected' : ''}>New</option>
            <option value="contacted" ${lead.status === 'contacted' ? 'selected' : ''}>Contacted</option>
            <option value="booked" ${lead.status === 'booked' ? 'selected' : ''}>Booked</option>
          </select>
        </td>
        <td>
          <div style="display:flex;gap:6px;">
            ${cleanPhone ? `
              <a href="${waLink}" target="_blank" class="admin-btn small" style="background:#25D366;padding:4px 10px;font-size:0.75rem;">
                WhatsApp
              </a>
            ` : ''}
            <button class="admin-btn danger small lead-del-btn" data-lead-idx="${idx}" style="padding:4px 8px;">✕</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  tbody.querySelectorAll('.lead-status-select').forEach(sel => {
    sel.addEventListener('change', (e) => {
      const idx = parseInt(e.target.dataset.leadIdx);
      leads[idx].status = e.target.value;
      localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(leads));
      showToast('Lead status updated', 'success');
    });
  });

  tbody.querySelectorAll('.lead-del-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(e.target.dataset.leadIdx);
      const lead = leads[idx];
      requestSecurityConfirmation({
        icon: '🗑️',
        title: 'Delete Customer Inquiry',
        desc: `Are you sure you want to delete the inquiry from ${lead ? lead.name : 'this client'}?`,
        summary: [
          { label: 'Client Name', value: lead ? lead.name : '—' },
          { label: 'Session Type', value: lead ? lead.session : '—' }
        ],
        confirmText: 'Update Live Server',
        confirmBtnClass: 'admin-btn danger',
        onConfirm: () => {
          leads.splice(idx, 1);
          localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(leads));
          renderLeads();
          showToast('Inquiry removed');
        }
      });
    });
  });
}

/**
 * Image Compression & Direct PC Folder Photo Selection (for Services & Packages)
 */
function compressImageToDataUrl(file, maxDim = 960, quality = 0.84) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(e.target.result);
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function getFriendlyPhotoName(src) {
  if (!src) return 'No photo selected yet';
  const inPhotos = (currentData.photos || []).find(p => p.src === src);
  if (inPhotos && inPhotos.caption) return inPhotos.caption;
  const inPkgs = (currentData.packages || []).find(p => p.image === src);
  if (inPkgs && inPkgs.title) return inPkgs.title + ' Photo';
  const inSvcs = (currentData.services || []).find(s => s.image === src);
  if (inSvcs && inSvcs.title) return inSvcs.title + ' Photo';
  if (src.startsWith('data:')) return 'Selected Photo from Computer';
  return 'Studio Theme Photo';
}

/**
 * TAB 2: Services & Specializations
 */
function renderServices() {
  const container = document.getElementById('servicesList');
  if (!container) return;

  container.innerHTML = currentData.services.map((svc, idx) => `
    <div class="admin-card" style="margin-bottom:20px;border-left:4px solid var(--color-terracotta);">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
        <div style="display:flex;align-items:center;gap:14px;">
          <img src="${svc.image || 'img1.JPG'}" alt="${escapeAttr(svc.title)}" class="svc-header-thumb" data-svc-idx="${idx}" style="width:60px;height:60px;border-radius:10px;object-fit:cover;border:1px solid rgba(37,63,53,0.15);" onerror="this.src='img1.JPG'" />
          <div>
            <span style="font-family:var(--font-mono);font-size:0.68rem;text-transform:uppercase;color:var(--color-terracotta);letter-spacing:0.12em;font-weight:700;">Service #${idx + 1}</span>
            <h3 style="font-family:var(--font-display);font-size:1.4rem;color:var(--color-primary);margin-top:2px;">${svc.title}</h3>
          </div>
        </div>
        <div>
          <button class="admin-btn danger small svc-del-btn" data-svc-idx="${idx}">Remove</button>
        </div>
      </div>

      <div class="form-row tri-col">
        <div>
          <label class="admin-label">Service Title</label>
          <input type="text" class="admin-input svc-title" value="${escapeAttr(svc.title)}" data-svc-idx="${idx}" />
        </div>
        <div>
          <label class="admin-label">Category Pill Label</label>
          <input type="text" class="admin-input svc-category" value="${escapeAttr(svc.category || '')}" data-svc-idx="${idx}" />
        </div>
        <div>
          <label class="admin-label">Tag Badge (Top Right)</label>
          <input type="text" class="admin-input svc-badge" value="${escapeAttr(svc.badge || '')}" data-svc-idx="${idx}" />
        </div>
      </div>

      <div class="form-row" style="align-items:stretch;">
        <div>
          <label class="admin-label">Service Photo (From Your Computer)</label>
          <input type="hidden" class="svc-image" value="${escapeAttr(svc.image || '')}" data-svc-idx="${idx}" />
          <input type="file" class="svc-file-input" accept="image/*" data-svc-idx="${idx}" style="display:none;" />
          <div class="admin-photo-picker-box">
            <img src="${svc.image || 'img1.JPG'}" alt="Selected photo" class="admin-photo-picker-thumb svc-preview-img" data-svc-idx="${idx}" onerror="this.src='img1.JPG'" />
            <div class="admin-photo-picker-info">
              <span class="admin-photo-picker-status svc-photo-label" data-svc-idx="${idx}">${escapeHtml(getFriendlyPhotoName(svc.image))}</span>
              <div class="admin-photo-picker-actions">
                <button type="button" class="admin-btn secondary small svc-pick-pc-btn" data-svc-idx="${idx}">Choose Photo from Computer</button>
              </div>
            </div>
          </div>
        </div>
        <div>
          <label class="admin-label">WhatsApp Enquiry Template</label>
          <input type="text" class="admin-input svc-wamsg" value="${escapeAttr(svc.whatsappMsg || '')}" data-svc-idx="${idx}" />
        </div>
      </div>

      <div class="form-group full-width" style="margin-bottom:14px;">
        <label class="admin-label">Service Description</label>
        <textarea class="admin-textarea svc-desc" rows="2" data-svc-idx="${idx}">${escapeHtml(svc.desc)}</textarea>
      </div>

      <div class="form-group full-width">
        <label class="admin-label">Highlights / Inclusions (one per line)</label>
        <textarea class="admin-textarea svc-highlights" rows="3" data-svc-idx="${idx}" style="font-family:var(--font-mono);font-size:0.82rem;">${escapeHtml((svc.highlights || []).join('\n'))}</textarea>
      </div>

      <div style="display:flex;justify-content:flex-end;margin-top:16px;padding-top:14px;border-top:1px solid rgba(37,63,53,0.08);">
        <button class="admin-btn terracotta svc-save-btn" data-svc-idx="${idx}">Save Service</button>
      </div>
    </div>
  `).join('');

  // Wire direct PC folder image upload for Services
  container.querySelectorAll('.svc-pick-pc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.svcIdx);
      const fileInput = container.querySelector(`.svc-file-input[data-svc-idx="${idx}"]`);
      if (fileInput) fileInput.click();
    });
  });

  container.querySelectorAll('.svc-file-input').forEach(input => {
    input.addEventListener('change', async (e) => {
      const idx = parseInt(input.dataset.svcIdx);
      const file = e.target.files[0];
      if (!file) return;

      const hiddenInput = container.querySelector(`.svc-image[data-svc-idx="${idx}"]`);
      const previewImg = container.querySelector(`.svc-preview-img[data-svc-idx="${idx}"]`);
      const headerThumb = container.querySelector(`.svc-header-thumb[data-svc-idx="${idx}"]`);
      const photoLabel = container.querySelector(`.svc-photo-label[data-svc-idx="${idx}"]`);

      try {
        const dataUrl = await compressImageToDataUrl(file);
        const friendly = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
        hiddenInput.value = dataUrl;
        if (previewImg) previewImg.src = dataUrl;
        if (headerThumb) headerThumb.src = dataUrl;
        if (photoLabel) photoLabel.textContent = friendly || 'Selected from Computer';
        showToast('Photo loaded from computer! Scroll down and click "Save Service" to update live server.', 'success');
      } catch (err) {
        showToast('Could not read selected image. Please try another file.', 'error');
      } finally {
        input.value = '';
      }
    });
  });

  container.querySelectorAll('.svc-save-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.svcIdx);
      const svc = currentData.services[idx];
      const newTitle = container.querySelector(`.svc-title[data-svc-idx="${idx}"]`).value.trim();
      const newCategory = container.querySelector(`.svc-category[data-svc-idx="${idx}"]`).value.trim();
      const newBadge = container.querySelector(`.svc-badge[data-svc-idx="${idx}"]`).value.trim();
      const newImage = container.querySelector(`.svc-image[data-svc-idx="${idx}"]`).value.trim();
      const newWaMsg = container.querySelector(`.svc-wamsg[data-svc-idx="${idx}"]`).value.trim();
      const newDesc = container.querySelector(`.svc-desc[data-svc-idx="${idx}"]`).value.trim();
      const newHighlights = container.querySelector(`.svc-highlights[data-svc-idx="${idx}"]`).value
        .split('\n')
        .map(h => h.trim())
        .filter(Boolean);

      requestSecurityConfirmation({
        icon: '📸',
        title: 'Confirm Service Update',
        desc: `Update photoshoot service "${newTitle || svc.title}" on the live website server?`,
        summary: [
          { label: 'Service Title', value: newTitle },
          { label: 'Category', value: newCategory },
          { label: 'Selected Photo', value: getFriendlyPhotoName(newImage) }
        ],
        confirmText: 'Update Live Server',
        onConfirm: () => {
          svc.title = newTitle;
          svc.category = newCategory;
          svc.badge = newBadge;
          svc.image = newImage;
          svc.whatsappMsg = newWaMsg;
          svc.desc = newDesc;
          svc.highlights = newHighlights;
          saveData();
          renderServices();
          showToast(`✓ "${newTitle}" updated on live server!`, 'success');
        }
      });
    });
  });

  container.querySelectorAll('.svc-del-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.svcIdx);
      const svc = currentData.services[idx];
      requestSecurityConfirmation({
        icon: '🗑️',
        title: 'Remove Photoshoot Service',
        desc: `Are you sure you want to remove "${svc ? svc.title : 'this service'}" from the live website server?`,
        summary: [
          { label: 'Service', value: svc ? svc.title : '—' },
          { label: 'Category', value: svc ? svc.category : '—' }
        ],
        confirmText: 'Update Live Server',
        confirmBtnClass: 'admin-btn danger',
        onConfirm: () => {
          currentData.services.splice(idx, 1);
          saveData();
          renderServices();
          showToast('Service removed from live server', 'success');
        }
      });
    });
  });
}

/**
 * Gallery Caption Presets (6 Core Photoshoot Types, 24 short poetic captions)
 */
const CAPTION_PRESETS = {
  newborn: {
    name: 'Newborn & Baby',
    captions: [
      'the quiet hour — newborn',
      'soft beginnings — tiny toes',
      'small wonder — newborn floral',
      'gentle dream — bonnet portrait'
    ]
  },
  maternity: {
    name: 'Maternity & Motherhood',
    captions: [
      'botanical bloom — maternity',
      'serene anticipation — maternity',
      'motherhood quietude',
      'graceful glow — maternity'
    ]
  },
  prewedding: {
    name: 'Pre-Wedding & Couples',
    captions: [
      'forever began here — pre-wedding',
      'golden hour vows — pre-wedding',
      'quiet romance — couple story',
      'two souls, one horizon'
    ]
  },
  birthday: {
    name: 'Pre-Birthday',
    captions: [
      'boho explorer — pre-birthday',
      'teddy & teepee magic — pre-birthday',
      'sweet milestones — pre-birthday',
      'one year of pure magic'
    ]
  },
  family: {
    name: 'Family & Tender Moments',
    captions: [
      'boundless joy — family',
      'held close — parent & baby',
      'tender embraces — family',
      'the warmest love — family'
    ]
  },
  commercial: {
    name: 'Commercial & Brand',
    captions: [
      'luxe aesthetics — commercial',
      'editorial elegance — brand styling',
      'minimalist textures — product',
      'curated craft & details'
    ]
  }
};

function renderUploadCaptionChips(category) {
  const container = document.getElementById('captionChipsContainer');
  const catLabel = document.getElementById('captionCategoryLabel');
  const captionInput = document.getElementById('newPhotoCaption');
  if (!container) return;

  const resolvedCat = (category === 'details' ? 'newborn' : category) || 'newborn';
  const group = CAPTION_PRESETS[resolvedCat] || CAPTION_PRESETS.newborn;

  if (catLabel) {
    catLabel.textContent = `(${group.name})`;
  }

  const currentVal = captionInput ? captionInput.value.trim() : '';

  container.innerHTML = group.captions.map(cap => `
    <button type="button" class="caption-chip ${currentVal === cap ? 'active' : ''}" data-caption="${cap.replace(/"/g, '&quot;')}">
      ${cap}
    </button>
  `).join('');

  container.querySelectorAll('.caption-chip').forEach(btn => {
    btn.onclick = () => {
      if (captionInput) {
        captionInput.value = btn.dataset.caption;
        container.querySelectorAll('.caption-chip').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        captionInput.focus();
      }
    };
  });
}

function initCaptionPresets() {
  const select = document.getElementById('captionPresetSelect');
  const datalist = document.getElementById('captionSuggestions');
  const catSelect = document.getElementById('newPhotoCategory');
  const captionInput = document.getElementById('newPhotoCaption');
  const clearBtn = document.getElementById('captionClearBtn');

  if (datalist) {
    let datalistHtml = '';
    Object.values(CAPTION_PRESETS).forEach(grp => {
      grp.captions.forEach(c => {
        datalistHtml += `<option value="${c}">${grp.name}</option>`;
      });
    });
    datalist.innerHTML = datalistHtml;
  }

  if (select) {
    let selectHtml = '<option value="">— Or browse all 6 photoshoot types —</option>';
    Object.entries(CAPTION_PRESETS).forEach(([key, grp]) => {
      selectHtml += `<optgroup label="${grp.name}">`;
      grp.captions.forEach(c => {
        selectHtml += `<option value="${c}">${c}</option>`;
      });
      selectHtml += `</optgroup>`;
    });
    select.innerHTML = selectHtml;

    select.addEventListener('change', () => {
      if (select.value && captionInput) {
        captionInput.value = select.value;
        const chips = document.querySelectorAll('#captionChipsContainer .caption-chip');
        chips.forEach(ch => ch.classList.toggle('active', ch.dataset.caption === select.value));
      }
    });
  }

  if (catSelect) {
    catSelect.addEventListener('change', () => {
      renderUploadCaptionChips(catSelect.value);
    });
  }

  if (captionInput) {
    captionInput.addEventListener('input', () => {
      const val = captionInput.value.trim();
      const chips = document.querySelectorAll('#captionChipsContainer .caption-chip');
      chips.forEach(ch => ch.classList.toggle('active', ch.dataset.caption === val));
    });
  }

  if (clearBtn && captionInput) {
    clearBtn.addEventListener('click', () => {
      captionInput.value = '';
      if (select) select.value = '';
      const chips = document.querySelectorAll('#captionChipsContainer .caption-chip');
      chips.forEach(ch => ch.classList.remove('active'));
      captionInput.focus();
    });
  }

  if (catSelect) {
    renderUploadCaptionChips(catSelect.value);
  }
}

/**
 * TAB 3: Gallery Photos
 */
function renderPhotoGrid() {
  const grid = document.getElementById('photoGrid');
  const countBadge = document.getElementById('photoTotalBadge');
  if (!grid) return;

  const filtered = currentCategoryFilter === 'all'
    ? currentData.photos
    : currentData.photos.filter(p => (p.category || 'newborn') === currentCategoryFilter);

  if (countBadge) countBadge.textContent = `${filtered.length} photos shown (${currentData.photos.length} total)`;

  grid.innerHTML = filtered.map(photo => {
    const realIdx = currentData.photos.indexOf(photo);
    return `
      <div class="photo-item" data-index="${realIdx}">
        <img src="${photo.src}" alt="${photo.alt || ''}" loading="lazy" onerror="this.src='img1.JPG'" />
        <div class="photo-actions">
          <button class="photo-btn edit" data-idx="${realIdx}" title="Edit details">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>
          <button class="photo-btn del" data-idx="${realIdx}" title="Delete photo">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <div style="position:absolute;bottom:0;left:0;right:0;padding:6px 10px;background:linear-gradient(to top,rgba(0,0,0,0.8),transparent);font-size:0.68rem;color:#fff;font-family:var(--font-mono);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
          ${photo.caption || 'untitled'}
        </div>
        <div style="position:absolute;top:8px;left:8px;padding:2px 8px;border-radius:4px;background:rgba(0,0,0,0.65);font-size:0.62rem;color:#fff;font-family:var(--font-mono);text-transform:uppercase;">
          ${photo.category || 'newborn'}
        </div>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('.photo-btn.del').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.idx);
      const photo = currentData.photos[idx];
      requestSecurityConfirmation({
        icon: '🗑️',
        title: 'Delete Gallery Photo',
        desc: 'Are you sure you want to delete this photo from the live gallery?',
        summary: [
          { label: 'Caption', value: photo ? photo.caption : '—' },
          { label: 'Category', value: photo ? photo.category : '—' }
        ],
        confirmText: 'Update Live Server',
        confirmBtnClass: 'admin-btn danger',
        onConfirm: () => {
          currentData.photos.splice(idx, 1);
          saveData();
          renderPhotoGrid();
          showToast('Photo removed from live server', 'success');
        }
      });
    });
  });

  grid.querySelectorAll('.photo-btn.edit').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openPhotoEditModal(parseInt(btn.dataset.idx));
    });
  });
}

function openPhotoEditModal(idx) {
  const photo = currentData.photos[idx];
  if (!photo) return;

  const modal = document.createElement('div');
  modal.style.cssText = 'position:fixed;inset:0;z-index:3000;background:rgba(0,0,0,0.75);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px;';
  modal.innerHTML = `
    <div style="background:#fff;border-radius:20px;padding:28px;max-width:560px;width:100%;box-shadow:0 20px 50px rgba(0,0,0,0.3);max-height:92vh;overflow-y:auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <h3 style="font-family:var(--font-display);color:var(--color-primary);font-size:1.3rem;margin:0;">Edit Photo Details</h3>
        <button id="modalClose" style="background:none;border:none;font-size:1.5rem;cursor:pointer;color:var(--color-primary);">&times;</button>
      </div>
      <div style="display:flex;gap:16px;margin-bottom:16px;align-items:flex-start;">
        <div style="width:110px;height:110px;border-radius:10px;overflow:hidden;border:1px solid rgba(37,63,53,0.15);background:var(--color-biscuit);flex-shrink:0;transition:all 0.25s ease;" id="modalThumbContainer">
          <img src="${photo.src}" id="modalThumbImg" style="width:100%;height:100%;object-fit:cover;display:block;" />
        </div>
        <div style="flex:1;">
          <label class="admin-label">Image URL / Path</label>
          <input type="text" class="admin-input" id="editSrc" value="${photo.src}" />
        </div>
      </div>
      <div class="form-row">
        <div>
          <label class="admin-label">Category</label>
          <select class="admin-select" id="editCat">
            <option value="newborn" ${photo.category === 'newborn' ? 'selected' : ''}>Newborn & Baby</option>
            <option value="maternity" ${photo.category === 'maternity' ? 'selected' : ''}>Maternity & Motherhood</option>
            <option value="prewedding" ${photo.category === 'prewedding' ? 'selected' : ''}>Pre-Wedding & Couples</option>
            <option value="birthday" ${photo.category === 'birthday' ? 'selected' : ''}>Pre-Birthday</option>
            <option value="commercial" ${photo.category === 'commercial' ? 'selected' : ''}>Commercial & Brand</option>
            <option value="family" ${photo.category === 'family' ? 'selected' : ''}>Family & Tender Moments</option>
            <option value="details" ${photo.category === 'details' ? 'selected' : ''}>Tiny Details & Hands</option>
          </select>
        </div>
        <div>
          <label class="admin-label">Grid Layout Size</label>
          <select class="admin-select" id="editSize">
            <option value="col-span-6" ${photo.size === 'col-span-6' ? 'selected' : ''}>Medium (Half Width - 6 col)</option>
            <option value="col-span-7-row-2" ${photo.size === 'col-span-7-row-2' ? 'selected' : ''}>Featured Portrait (Large - 7 col, 2 row)</option>
            <option value="col-span-5" ${photo.size === 'col-span-5' ? 'selected' : ''}>Standard (5 col)</option>
            <option value="col-span-12" ${photo.size === 'col-span-12' ? 'selected' : ''}>Full Width Banner (12 col)</option>
          </select>
        </div>
      </div>
      <div class="form-group" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <label class="admin-label" style="margin-bottom:0;">Caption / Story Title</label>
          <span style="font-size:0.7rem;color:var(--color-terracotta);font-family:var(--font-mono);">Click below or type</span>
        </div>
        <input type="text" class="admin-input" id="editCaption" value="${photo.caption || ''}" list="captionSuggestions" />
        <div style="margin-top:8px;background:#fbf9f6;padding:10px 12px;border-radius:10px;border:1px dashed rgba(37,63,53,0.2);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap;">
            <span style="font-size:0.7rem;font-family:var(--font-mono);font-weight:700;color:var(--color-primary);text-transform:uppercase;">Suggested Captions:</span>
            <select id="modalCaptionPresetSelect" class="admin-select caption-select-compact" style="font-size:0.74rem!important;padding:3px 6px!important;min-width:160px;width:auto;">
              <option value="">— Pick from all 6 types —</option>
            </select>
          </div>
          <div id="modalCaptionChips" class="caption-chips-wrap"></div>
        </div>
      </div>
      <div class="form-group" style="margin-bottom:20px;">
        <label class="admin-label">Accessibility Alt Text</label>
        <input type="text" class="admin-input" id="editAlt" value="${photo.alt || ''}" />
      </div>
      <button class="admin-btn" id="modalSave" style="width:100%;justify-content:center;">Save Photo Changes</button>
    </div>
  `;
  document.body.appendChild(modal);

  const editCatSelect = modal.querySelector('#editCat');
  const editCapInput = modal.querySelector('#editCaption');
  const modalPresetSelect = modal.querySelector('#modalCaptionPresetSelect');
  const modalChipsContainer = modal.querySelector('#modalCaptionChips');
  const editSizeSelect = modal.querySelector('#editSize');
  const modalThumbContainer = modal.querySelector('#modalThumbContainer');

  function adjustModalThumb(sz) {
    if (!modalThumbContainer) return;
    if (sz === 'col-span-7-row-2') {
      modalThumbContainer.style.width = '100px';
      modalThumbContainer.style.height = '145px';
    } else if (sz === 'col-span-6') {
      modalThumbContainer.style.width = '130px';
      modalThumbContainer.style.height = '95px';
    } else if (sz === 'col-span-5') {
      modalThumbContainer.style.width = '105px';
      modalThumbContainer.style.height = '125px';
    } else if (sz === 'col-span-12') {
      modalThumbContainer.style.width = '165px';
      modalThumbContainer.style.height = '75px';
    } else {
      modalThumbContainer.style.width = '110px';
      modalThumbContainer.style.height = '110px';
    }
  }
  if (editSizeSelect) {
    editSizeSelect.addEventListener('change', () => adjustModalThumb(editSizeSelect.value));
    adjustModalThumb(editSizeSelect.value);
  }

  if (modalPresetSelect) {
    let optHtml = '<option value="">— Pick from all 6 types —</option>';
    Object.entries(CAPTION_PRESETS).forEach(([key, grp]) => {
      optHtml += `<optgroup label="${grp.name}">`;
      grp.captions.forEach(c => {
        optHtml += `<option value="${c}">${c}</option>`;
      });
      optHtml += `</optgroup>`;
    });
    modalPresetSelect.innerHTML = optHtml;
    modalPresetSelect.onchange = () => {
      if (modalPresetSelect.value && editCapInput) {
        editCapInput.value = modalPresetSelect.value;
        modalChipsContainer.querySelectorAll('.caption-chip').forEach(ch => {
          ch.classList.toggle('active', ch.dataset.caption === modalPresetSelect.value);
        });
      }
    };
  }

  function updateModalChips(cat) {
    if (!modalChipsContainer) return;
    const resolved = (cat === 'details' ? 'newborn' : cat) || 'newborn';
    const grp = CAPTION_PRESETS[resolved] || CAPTION_PRESETS.newborn;
    const currentVal = editCapInput ? editCapInput.value.trim() : '';

    modalChipsContainer.innerHTML = grp.captions.map(c => `
      <button type="button" class="caption-chip ${currentVal === c ? 'active' : ''}" data-caption="${c.replace(/"/g, '&quot;')}">
        ${c}
      </button>
    `).join('');

    modalChipsContainer.querySelectorAll('.caption-chip').forEach(btn => {
      btn.onclick = () => {
        if (editCapInput) {
          editCapInput.value = btn.dataset.caption;
          modalChipsContainer.querySelectorAll('.caption-chip').forEach(ch => ch.classList.remove('active'));
          btn.classList.add('active');
          editCapInput.focus();
        }
      };
    });
  }

  if (editCatSelect) {
    editCatSelect.addEventListener('change', () => updateModalChips(editCatSelect.value));
    updateModalChips(editCatSelect.value);
  }

  if (editCapInput) {
    editCapInput.addEventListener('input', () => {
      const val = editCapInput.value.trim();
      modalChipsContainer.querySelectorAll('.caption-chip').forEach(ch => {
        ch.classList.toggle('active', ch.dataset.caption === val);
      });
    });
  }

  modal.querySelector('#modalClose').onclick = () => modal.remove();
  modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
  modal.querySelector('#modalSave').onclick = () => {
    const newSrc = document.getElementById('editSrc').value.trim();
    const newCat = document.getElementById('editCat').value;
    const newSize = document.getElementById('editSize').value;
    const newCaption = document.getElementById('editCaption').value.trim();
    const newAlt = document.getElementById('editAlt').value.trim();

    requestSecurityConfirmation({
      icon: '🖼️',
      title: 'Save Photo Details',
      desc: 'Publish updated photo details to the live gallery?',
      summary: [
        { label: 'Caption', value: newCaption || 'untitled' },
        { label: 'Category', value: newCat },
        { label: 'Size', value: newSize }
      ],
      confirmText: 'Update Live Server',
      onConfirm: () => {
        photo.src = newSrc;
        photo.category = newCat;
        photo.size = newSize;
        photo.caption = newCaption;
        photo.alt = newAlt;
        saveData();
        renderPhotoGrid();
        modal.remove();
        showToast('Photo details updated on live server!', 'success');
      }
    });
  };
}

function handleFileUpload(files) {
  const maxSize = 8 * 1024 * 1024;
  const validFiles = Array.from(files).filter(f => {
    if (!f.type.startsWith('image/')) {
      showToast(`${f.name} is not an image file`, 'error');
      return false;
    }
    if (f.size > maxSize) {
      showToast(`${f.name} is too large (> 8MB)`, 'error');
      return false;
    }
    return true;
  });

  if (!validFiles.length) return;

  let loadedCount = 0;
  validFiles.forEach(file => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
      const id = 'sq_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);

      selectedImagesQueue.push({
        id,
        file,
        dataUrl,
        name: file.name,
        cleanName
      });

      loadedCount++;
      if (loadedCount === validFiles.length) {
        selectedFiles = selectedImagesQueue.map(item => item.file);
        renderSelectedQueue();
      }
    };
    reader.readAsDataURL(file);
  });
}

function renderSelectedQueue() {
  const section = document.getElementById('selectedQueueSection');
  const countBadge = document.getElementById('selectedQueueCount');
  const grid = document.getElementById('selectedQueueGrid');
  const uploadBtn = document.getElementById('uploadBtn');

  if (!section || !grid) return;

  if (selectedImagesQueue.length === 0) {
    section.style.display = 'none';
    if (countBadge) countBadge.textContent = '0';
    if (uploadBtn) {
      uploadBtn.disabled = true;
      uploadBtn.textContent = 'Upload Selected Photos';
    }
    selectedFiles = [];
    const fileInput = document.getElementById('photoInput');
    if (fileInput) fileInput.value = '';
    return;
  }

  section.style.display = 'block';
  if (countBadge) countBadge.textContent = selectedImagesQueue.length;

  if (uploadBtn) {
    uploadBtn.disabled = false;
    uploadBtn.textContent = `Upload ${selectedImagesQueue.length} Selected Image(s)`;
  }
  selectedFiles = selectedImagesQueue.map(item => item.file);

  const currentSize = document.getElementById('newPhotoSize') ? document.getElementById('newPhotoSize').value : 'col-span-6';

  grid.innerHTML = selectedImagesQueue.map(item => `
    <div class="selected-photo-card size-${currentSize}" data-id="${item.id}">
      <img src="${item.dataUrl}" alt="${item.cleanName}" />
      <button type="button" class="selected-photo-del-btn" data-id="${item.id}" title="Delete selected image">✕</button>
    </div>
  `).join('');

  // Wire delete buttons (✕)
  grid.querySelectorAll('.selected-photo-del-btn').forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      removeSelectedImage(btn.dataset.id);
    };
  });
}

function removeSelectedImage(id) {
  selectedImagesQueue = selectedImagesQueue.filter(x => x.id !== id);
  renderSelectedQueue();
}

function clearAllSelectedImages() {
  selectedImagesQueue = [];
  renderSelectedQueue();
}

function uploadPhotos() {
  if (selectedImagesQueue.length === 0) return;
  const cat = document.getElementById('newPhotoCategory').value;
  const size = document.getElementById('newPhotoSize').value;
  const userCaption = document.getElementById('newPhotoCaption').value.trim();

  selectedImagesQueue.forEach(item => {
    currentData.photos.unshift({
      src: item.dataUrl,
      alt: userCaption || item.cleanName,
      category: cat,
      size: size,
      caption: userCaption || item.cleanName
    });
  });

  const count = selectedImagesQueue.length;
  selectedImagesQueue = [];
  selectedFiles = [];
  renderSelectedQueue();

  document.getElementById('newPhotoCaption').value = '';
  const presetSel = document.getElementById('captionPresetSelect');
  if (presetSel) presetSel.value = '';
  document.querySelectorAll('#captionChipsContainer .caption-chip').forEach(c => c.classList.remove('active'));

  saveData();
  renderPhotoGrid();
  showToast(`✓ Successfully uploaded ${count} photo(s) to live server!`, 'success');
}

/**
 * TAB 4: Packages & Pricing
 */
function renderPackages() {
  const container = document.getElementById('packagesList');
  if (!container) return;

  container.innerHTML = currentData.packages.map((pkg, idx) => `
    <div class="admin-card" style="margin-bottom:20px;border-left:4px solid ${pkg.popular ? 'var(--color-terracotta)' : 'var(--color-primary)'};">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
        <div style="display:flex;align-items:center;gap:14px;">
          <img src="${pkg.image || 'img1.JPG'}" alt="${escapeAttr(pkg.title)}" class="pkg-header-thumb" data-pkg-idx="${idx}" style="width:56px;height:70px;border-radius:10px;object-fit:cover;border:1px solid rgba(37,63,53,0.15);" onerror="this.src='img1.JPG'" />
          <div>
            <span style="font-family:var(--font-mono);font-size:0.68rem;text-transform:uppercase;color:var(--color-terracotta);letter-spacing:0.12em;font-weight:700;">
              ${(pkg.category || 'newborn').toUpperCase()} • ${pkg.label || 'Theme'} • ${pkg.price || '₹4,999'}
            </span>
            <h3 style="font-family:var(--font-display);font-size:1.35rem;color:var(--color-primary);margin-top:2px;">
              ${pkg.title}
              ${pkg.popular ? '<span style="font-size:0.68rem;background:var(--color-terracotta);color:#fff;padding:2px 8px;border-radius:999px;font-family:var(--font-mono);margin-left:8px;">Popular Theme</span>' : ''}
            </h3>
          </div>
        </div>
        <div>
          <button class="admin-btn danger small pkg-del-btn" data-pkg-idx="${idx}">Remove</button>
        </div>
      </div>

      <div class="form-row tri-col">
        <div>
          <label class="admin-label">Category</label>
          <select class="admin-select pkg-category" data-pkg-idx="${idx}">
            <option value="newborn" ${pkg.category === 'newborn' ? 'selected' : ''}>Newborn &amp; Baby</option>
            <option value="birthday" ${pkg.category === 'birthday' ? 'selected' : ''}>Pre-Birthday</option>
            <option value="family" ${pkg.category === 'family' ? 'selected' : ''}>Family</option>
            <option value="maternity" ${pkg.category === 'maternity' ? 'selected' : ''}>Maternity</option>
            <option value="prewedding" ${pkg.category === 'prewedding' ? 'selected' : ''}>Pre-Wedding</option>
            <option value="commercial" ${pkg.category === 'commercial' ? 'selected' : ''}>Commercial</option>
            <option value="custom" ${pkg.category === 'custom' ? 'selected' : ''}>Custom Theme</option>
          </select>
        </div>
        <div>
          <label class="admin-label">Theme Badge Label</label>
          <input type="text" class="admin-input pkg-label" value="${escapeAttr(pkg.label)}" data-pkg-idx="${idx}" />
        </div>
        <div>
          <label class="admin-label">Theme Package Title</label>
          <input type="text" class="admin-input pkg-title" value="${escapeAttr(pkg.title)}" data-pkg-idx="${idx}" />
        </div>
      </div>

      <div class="form-row" style="margin-top:10px;align-items:stretch;">
        <div>
          <label class="admin-label">Package Price (e.g. ₹4,999)</label>
          <input type="text" class="admin-input pkg-price" value="${escapeAttr(pkg.price || '₹4,999')}" data-pkg-idx="${idx}" />
        </div>
        <div>
          <label class="admin-label">Theme Photo (From Your Computer)</label>
          <input type="hidden" class="pkg-image" value="${escapeAttr(pkg.image || '')}" data-pkg-idx="${idx}" />
          <input type="file" class="pkg-file-input" accept="image/*" data-pkg-idx="${idx}" style="display:none;" />
          <div class="admin-photo-picker-box">
            <img src="${pkg.image || 'img1.JPG'}" alt="Selected theme photo" class="admin-photo-picker-thumb portrait pkg-preview-img" data-pkg-idx="${idx}" onerror="this.src='img1.JPG'" />
            <div class="admin-photo-picker-info">
              <span class="admin-photo-picker-status pkg-photo-label" data-pkg-idx="${idx}">${escapeHtml(getFriendlyPhotoName(pkg.image))}</span>
              <div class="admin-photo-picker-actions">
                <button type="button" class="admin-btn secondary small pkg-pick-pc-btn" data-pkg-idx="${idx}">Choose Photo from Computer</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="form-group full-width" style="margin-bottom:14px;">
        <label class="admin-label">Theme Description</label>
        <textarea class="admin-textarea pkg-desc" rows="2" data-pkg-idx="${idx}">${escapeHtml(pkg.desc)}</textarea>
      </div>

      <div class="form-row">
        <div>
          <label class="admin-label">Primary Button Text</label>
          <input type="text" class="admin-input pkg-ctatext" value="${escapeAttr(pkg.ctaText || 'Book This Theme')}" data-pkg-idx="${idx}" />
        </div>
        <div>
          <label class="admin-label">Button Color Styling</label>
          <select class="admin-select pkg-ctastyle" data-pkg-idx="${idx}">
            <option value="primary" ${pkg.ctaStyle === 'primary' ? 'selected' : ''}>Forest Pine Green</option>
            <option value="terracotta" ${pkg.ctaStyle === 'terracotta' ? 'selected' : ''}>Terracotta Highlight</option>
          </select>
        </div>
      </div>

      <div style="margin-bottom:6px;">
        <label class="checkbox-item" style="display:inline-flex;">
          <input type="checkbox" class="pkg-popular" ${pkg.popular ? 'checked' : ''} data-pkg-idx="${idx}" />
          <span>Mark as "Popular Theme" badge</span>
        </label>
      </div>

      <div style="display:flex;justify-content:flex-end;margin-top:16px;padding-top:14px;border-top:1px solid rgba(37,63,53,0.08);">
        <button class="admin-btn terracotta pkg-save-btn" data-pkg-idx="${idx}">Save Package</button>
      </div>
    </div>
  `).join('');

  // Wire direct PC folder image upload for Packages
  container.querySelectorAll('.pkg-pick-pc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.pkgIdx);
      const fileInput = container.querySelector(`.pkg-file-input[data-pkg-idx="${idx}"]`);
      if (fileInput) fileInput.click();
    });
  });

  container.querySelectorAll('.pkg-file-input').forEach(input => {
    input.addEventListener('change', async (e) => {
      const idx = parseInt(input.dataset.pkgIdx);
      const file = e.target.files[0];
      if (!file) return;

      const hiddenInput = container.querySelector(`.pkg-image[data-pkg-idx="${idx}"]`);
      const previewImg = container.querySelector(`.pkg-preview-img[data-pkg-idx="${idx}"]`);
      const headerThumb = container.querySelector(`.pkg-header-thumb[data-pkg-idx="${idx}"]`);
      const photoLabel = container.querySelector(`.pkg-photo-label[data-pkg-idx="${idx}"]`);

      try {
        const dataUrl = await compressImageToDataUrl(file);
        const friendly = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
        hiddenInput.value = dataUrl;
        if (previewImg) previewImg.src = dataUrl;
        if (headerThumb) headerThumb.src = dataUrl;
        if (photoLabel) photoLabel.textContent = friendly || 'Selected from Computer';
        showToast('Photo loaded from computer! Click "Save Package" at the bottom to update live server.', 'success');
      } catch (err) {
        showToast('Could not read selected image. Please try another file.', 'error');
      } finally {
        input.value = '';
      }
    });
  });

  container.querySelectorAll('.pkg-save-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.pkgIdx);
      const pkg = currentData.packages[idx];
      const newCategory = container.querySelector(`.pkg-category[data-pkg-idx="${idx}"]`).value;
      const newLabel = container.querySelector(`.pkg-label[data-pkg-idx="${idx}"]`).value.trim();
      const newTitle = container.querySelector(`.pkg-title[data-pkg-idx="${idx}"]`).value.trim();
      const newPrice = container.querySelector(`.pkg-price[data-pkg-idx="${idx}"]`).value.trim();
      const newImage = container.querySelector(`.pkg-image[data-pkg-idx="${idx}"]`).value.trim();
      const newDesc = container.querySelector(`.pkg-desc[data-pkg-idx="${idx}"]`).value.trim();
      const newCtaText = container.querySelector(`.pkg-ctatext[data-pkg-idx="${idx}"]`).value.trim();
      const newCtaStyle = container.querySelector(`.pkg-ctastyle[data-pkg-idx="${idx}"]`).value;
      const newPopular = container.querySelector(`.pkg-popular[data-pkg-idx="${idx}"]`).checked;

      requestSecurityConfirmation({
        icon: '🎁',
        title: 'Confirm Package Update',
        desc: `Update theme package "${newTitle || pkg.title}" on the live website server?`,
        summary: [
          { label: 'Theme Title', value: newTitle },
          { label: 'Package Price', value: newPrice },
          { label: 'Selected Photo', value: getFriendlyPhotoName(newImage) }
        ],
        confirmText: 'Update Live Server',
        onConfirm: () => {
          pkg.category = newCategory;
          pkg.label = newLabel;
          pkg.title = newTitle;
          pkg.price = newPrice || '₹4,999';
          pkg.image = newImage || 'img1.JPG';
          pkg.desc = newDesc;
          pkg.ctaText = newCtaText;
          pkg.ctaStyle = newCtaStyle;
          pkg.popular = newPopular;
          delete pkg.priceNote;
          delete pkg.highlights;
          saveData();
          renderPackages();
          showToast(`✓ "${newTitle}" updated on live server!`, 'success');
        }
      });
    });
  });

  container.querySelectorAll('.pkg-del-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.pkgIdx);
      const pkg = currentData.packages[idx];
      requestSecurityConfirmation({
        icon: '🗑️',
        title: 'Remove Package',
        desc: `Are you sure you want to delete "${pkg ? pkg.title : 'this package'}" from the live website server?`,
        summary: [
          { label: 'Package', value: pkg ? pkg.title : '—' },
          { label: 'Category', value: pkg ? pkg.category : '—' }
        ],
        confirmText: 'Update Live Server',
        confirmBtnClass: 'admin-btn danger',
        onConfirm: () => {
          currentData.packages.splice(idx, 1);
          saveData();
          renderPackages();
          showToast('Package removed from live server', 'success');
        }
      });
    });
  });
}

/**
 * TAB 7: FAQs
 */
function escapeAttr(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderFaqs() {
  const container = document.getElementById('faqsList');
  if (!container) return;

  if (!currentData.faqs || currentData.faqs.length === 0) {
    container.innerHTML = '<p style="color:var(--color-text-muted);font-style:italic;padding:12px 0;">No FAQs added yet. Click "+ Add New FAQ" above to add your first question.</p>';
    return;
  }

  container.innerHTML = currentData.faqs.map((faq, idx) => `
    <div class="admin-card" style="margin-bottom:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--color-primary);font-weight:700;">Question #${idx + 1}</span>
        <div style="display:flex;gap:8px;">
          <button class="admin-btn terracotta small faq-save-btn" data-faq-idx="${idx}">Save</button>
          <button class="admin-btn danger small faq-del-btn" data-faq-idx="${idx}">✕</button>
        </div>
      </div>
      <div class="form-group" style="margin-bottom:12px;">
        <label class="admin-label">Question</label>
        <input type="text" class="admin-input faq-q" value="${escapeAttr(faq.q)}" data-faq-idx="${idx}" />
      </div>
      <div class="form-group">
        <label class="admin-label">Answer</label>
        <textarea class="admin-textarea faq-a" rows="3" data-faq-idx="${idx}">${escapeHtml(faq.a)}</textarea>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.faq-save-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.faqIdx);
      const newQ = container.querySelector(`.faq-q[data-faq-idx="${idx}"]`).value.trim();
      const newA = container.querySelector(`.faq-a[data-faq-idx="${idx}"]`).value.trim();

      if (!newQ) {
        showToast('Please enter the question', 'error');
        return;
      }
      if (!newA) {
        showToast('Please enter the answer', 'error');
        return;
      }

      requestSecurityConfirmation({
        icon: '❓',
        title: 'Confirm FAQ Update',
        desc: 'Update this question and answer on the live website server?',
        summary: [
          { label: 'Question', value: newQ.length > 50 ? newQ.substring(0, 50) + '...' : newQ }
        ],
        confirmText: 'Update Live Server',
        onConfirm: () => {
          currentData.faqs[idx].q = newQ;
          currentData.faqs[idx].a = newA;
          saveData();
          renderFaqs();
          showToast('FAQ updated on live server!', 'success');
        }
      });
    });
  });

  container.querySelectorAll('.faq-del-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.faqIdx);
      const faq = currentData.faqs[idx];
      requestSecurityConfirmation({
        icon: '🗑️',
        title: 'Remove FAQ',
        desc: 'Remove this question and answer from the live website server?',
        summary: [
          { label: 'Question', value: faq ? (faq.q.length > 50 ? faq.q.substring(0, 50) + '...' : faq.q) : '—' }
        ],
        confirmText: 'Update Live Server',
        confirmBtnClass: 'admin-btn danger',
        onConfirm: () => {
          currentData.faqs.splice(idx, 1);
          saveData();
          renderFaqs();
          showToast('FAQ removed from live server', 'success');
        }
      });
    });
  });
}

function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.className = 'toast show ' + type;
  setTimeout(() => toast.classList.remove('show'), 3000);
}

/**
 * Live Server Update 2-Step Confirmation System
 * Used for all updates, additions, deletions, and sensitive changes to the live website server
 */
function requestSecurityConfirmation({
  icon = '⚡',
  badge = 'Step 2 Verification',
  badgeType = 'high', // 'high' | 'crit' | 'dang'
  title = 'Confirm Update to Live Server',
  desc = 'Are you sure you want to apply these changes to the live website server?',
  summary = [], // [{ label: 'Field', value: '...' }]
  dangerKeyword = null, // e.g. 'RESET'
  confirmText = 'Update Live Server',
  confirmBtnClass = 'admin-btn',
  onConfirm = () => {}
}) {
  const modal = document.getElementById('securityConfirmModal');
  if (!modal) {
    if (confirm(desc)) onConfirm();
    return;
  }

  const iconEl = document.getElementById('secModalIcon');
  const badgeEl = document.getElementById('secModalBadge');
  const titleEl = document.getElementById('secModalTitle');
  const descEl = document.getElementById('secModalDesc');
  const summaryBox = document.getElementById('secModalSummaryBox');
  const summaryList = document.getElementById('secModalSummaryList');
  const dangerBox = document.getElementById('secModalDangerBox');
  const dangerInput = document.getElementById('secModalDangerInput');
  const dangerLabel = document.getElementById('secModalDangerLabel');
  const confirmBtn = document.getElementById('secModalConfirmBtn');
  const cancelBtn = document.getElementById('secModalCancelBtn');
  const closeBtn = document.getElementById('secModalCloseBtn');

  if (iconEl) iconEl.textContent = icon;
  if (badgeEl) {
    badgeEl.textContent = badge;
    badgeEl.className = `security-modal-badge ${badgeType}`;
  }
  if (titleEl) titleEl.textContent = title;
  if (descEl) descEl.textContent = desc;

  // Render summary items
  if (summaryBox && summaryList) {
    if (summary && summary.length > 0) {
      summaryBox.style.display = 'block';
      summaryList.innerHTML = summary.map(item => `
        <div class="security-summary-item">
          <span class="security-summary-label">${item.label}</span>
          <span class="security-summary-value">${item.value || '—'}</span>
        </div>
      `).join('');
    } else {
      summaryBox.style.display = 'none';
    }
  }

  // Handle danger keyword
  if (dangerBox && dangerInput) {
    if (dangerKeyword) {
      dangerBox.style.display = 'block';
      if (dangerLabel) dangerLabel.innerHTML = `Type <strong>${dangerKeyword}</strong> to authorize:`;
      dangerInput.value = '';
      confirmBtn.disabled = true;
      confirmBtn.className = confirmBtnClass;
      dangerInput.oninput = () => {
        confirmBtn.disabled = dangerInput.value.trim().toUpperCase() !== dangerKeyword.toUpperCase();
      };
    } else {
      dangerBox.style.display = 'none';
      confirmBtn.disabled = false;
      confirmBtn.className = confirmBtnClass;
    }
  }

  if (confirmBtn) {
    confirmBtn.textContent = confirmText;
    confirmBtn.onclick = () => {
      closeModal();
      onConfirm();
    };
  }

  function closeModal() {
    modal.style.display = 'none';
    if (dangerInput) dangerInput.value = '';
  }

  if (cancelBtn) cancelBtn.onclick = closeModal;
  if (closeBtn) closeBtn.onclick = closeModal;
  modal.onclick = (e) => {
    if (e.target === modal) closeModal();
  };

  modal.style.display = 'flex';
  if (dangerKeyword && dangerInput) {
    setTimeout(() => dangerInput.focus(), 60);
  } else if (confirmBtn) {
    confirmBtn.focus();
  }
}

const requestLiveServerConfirm = requestSecurityConfirmation;
window.requestLiveServerConfirm = requestSecurityConfirmation;
window.requestSecurityConfirmation = requestSecurityConfirmation;

/**
 * Server-Backed Authentication Handling (Vercel Serverless + Node server.js)
 * Strictly local-only VS Code preview fallback on localhost/127.0.0.1/file: with Web Crypto SHA-256 (zero hardcoded credentials)
 */
const LOCAL_DEV_AUTH_KEY = 'decorspot_local_dev_auth';
const LOCAL_DEV_SESSION_KEY = 'decorspot_local_dev_session';

const authState = {
  authenticated: false,
  needsSetup: false,
  needsEnvSetup: false,
  serverAvailable: false,
  localPreviewMode: false
};

function isLocalLoopbackEnv() {
  if (typeof window === 'undefined') return false;
  const host = (window.location.hostname || '').toLowerCase();
  return window.location.protocol === 'file:' || host === 'localhost' || host === '127.0.0.1' || host === '';
}

async function hashLocalPasswordSha256(password, salt) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  if (window.crypto && window.crypto.subtle) {
    const buf = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback deterministic mixing only if subtle crypto unavailable on insecure file: context
  let h1 = 0xdeadbeef ^ data.length;
  let h2 = 0x41c6ce57 ^ data.length;
  for (let i = 0; i < data.length; i++) {
    h1 = Math.imul(h1 ^ data[i], 2654435761);
    h2 = Math.imul(h2 ^ data[i], 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}

function getLocalDevAuthRecord() {
  try {
    const raw = localStorage.getItem(LOCAL_DEV_AUTH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.email && parsed.salt && parsed.hash) return parsed;
  } catch (e) {}
  return null;
}

function randomHexSalt() {
  const arr = new Uint8Array(16);
  if (window.crypto && window.crypto.getRandomValues) {
    window.crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
}

function clearLegacyClientCredentials() {
  try {
    localStorage.removeItem('decorspot_admin_pwd');
    sessionStorage.removeItem('decorspot_admin_auth');
  } catch (e) {}
}

function updateLoginScreenMode() {
  const titleEl = document.getElementById('loginTitle');
  const subtitleEl = document.getElementById('loginSubtitle');
  const bannerEl = document.getElementById('loginNoticeBanner');
  const confirmWrap = document.getElementById('loginConfirmWrap');
  const confirmInput = document.getElementById('loginConfirmPassword');
  const pwdInput = document.getElementById('loginPassword');
  const submitBtn = document.getElementById('loginSubmitBtn');

  if (authState.needsEnvSetup) {
    if (titleEl) titleEl.textContent = 'Vercel Admin Setup';
    if (subtitleEl) subtitleEl.textContent = 'Environment variables required on Vercel';
    if (bannerEl) {
      bannerEl.textContent = 'In Vercel Dashboard -> Settings -> Environment Variables, add ADMIN_EMAIL and ADMIN_PASSWORD (plus optional SESSION_SECRET), then redeploy to enable login.';
      bannerEl.style.display = 'block';
    }
    if (confirmWrap) confirmWrap.style.display = 'none';
    if (confirmInput) confirmInput.required = false;
    if (submitBtn) {
      submitBtn.textContent = 'Sign In After Vercel Setup';
      submitBtn.disabled = false;
    }
    return;
  }

  if (!authState.serverAvailable && !authState.localPreviewMode) {
    if (titleEl) titleEl.textContent = 'Studio Admin Portal';
    if (subtitleEl) subtitleEl.textContent = 'Server authentication required';
    if (bannerEl) {
      bannerEl.textContent = 'Authentication API (/api/auth/status) is unavailable on this host. Ensure Vercel /api routes or node server.js are running.';
      bannerEl.style.display = 'block';
    }
    if (confirmWrap) confirmWrap.style.display = 'none';
    if (confirmInput) confirmInput.required = false;
    if (submitBtn) {
      submitBtn.textContent = 'Server Required';
      submitBtn.disabled = true;
    }
    return;
  }

  if (submitBtn) submitBtn.disabled = false;

  if (authState.needsSetup) {
    if (titleEl) titleEl.textContent = authState.localPreviewMode ? 'VS Code Local Setup' : 'Create Studio Admin';
    if (subtitleEl) {
      subtitleEl.textContent = authState.localPreviewMode
        ? 'Local preview setup: set a local email & password for this browser'
        : 'First-time setup: configure your admin email & password';
    }
    if (bannerEl) {
      bannerEl.textContent = authState.localPreviewMode
        ? 'Running in VS Code / Local Preview mode (no Node backend detected on this port). Your password is stored hashed only in this browser.'
        : 'No hardcoded password exists in source code. Set your admin email and password once to secure the dashboard.';
      bannerEl.style.display = 'block';
    }
    if (confirmWrap) confirmWrap.style.display = 'block';
    if (confirmInput) confirmInput.required = true;
    if (pwdInput) {
      pwdInput.setAttribute('autocomplete', 'new-password');
      pwdInput.placeholder = 'Create master password (min. 6 chars)';
    }
    if (submitBtn) submitBtn.textContent = 'Create Admin & Sign In';
  } else {
    if (titleEl) titleEl.textContent = 'Studio Admin Portal';
    if (subtitleEl) {
      subtitleEl.textContent = authState.localPreviewMode
        ? 'VS Code Local Preview Mode (localhost)'
        : 'Secure authentication for DecorSpot 2.0 Studio CMS';
    }
    if (bannerEl) {
      if (authState.localPreviewMode) {
        bannerEl.textContent = 'VS Code Local Preview mode active. Edits save in browser storage; run "node server.js" on port 3000 to sync data.json on disk.';
        bannerEl.style.display = 'block';
      } else {
        bannerEl.style.display = 'none';
      }
    }
    if (confirmWrap) confirmWrap.style.display = 'none';
    if (confirmInput) {
      confirmInput.required = false;
      confirmInput.value = '';
    }
    if (pwdInput) {
      pwdInput.setAttribute('autocomplete', 'current-password');
      pwdInput.placeholder = 'Enter master password';
    }
    if (submitBtn) submitBtn.textContent = 'Sign In to Dashboard';
  }
}

async function refreshAuthSession() {
  clearLegacyClientCredentials();
  if (window.location.protocol.startsWith('http')) {
    try {
      const res = await fetch('/api/auth/status?t=' + Date.now(), {
        cache: 'no-store',
        credentials: 'same-origin'
      });
      if (res.ok) {
        const data = await res.json();
        authState.serverAvailable = true;
        authState.localPreviewMode = false;
        authState.authenticated = !!data.authenticated;
        authState.needsSetup = !!data.needsSetup;
        authState.needsEnvSetup = !!data.needsEnvSetup;
        updateLoginScreenMode();
        if (authState.authenticated) {
          showAdmin();
        } else {
          showLogin();
        }
        return authState.authenticated;
      }
    } catch (e) {}
  }

  // Strictly local loopback / VS Code preview fallback (NEVER enabled on public internet domains)
  if (isLocalLoopbackEnv()) {
    authState.serverAvailable = false;
    authState.localPreviewMode = true;
    authState.needsEnvSetup = false;
    const rec = getLocalDevAuthRecord();
    authState.needsSetup = !rec;
    authState.authenticated = !!(rec && sessionStorage.getItem(LOCAL_DEV_SESSION_KEY) === rec.email);
    updateLoginScreenMode();
    if (authState.authenticated) {
      showAdmin();
    } else {
      showLogin();
    }
    return authState.authenticated;
  }

  authState.authenticated = false;
  authState.needsSetup = false;
  authState.needsEnvSetup = false;
  authState.serverAvailable = false;
  authState.localPreviewMode = false;
  updateLoginScreenMode();
  showLogin();
  return false;
}

function showAdmin() {
  const loginScreen = document.getElementById('loginScreen');
  const adminSection = document.querySelector('.admin-section');
  if (loginScreen) loginScreen.classList.add('hidden');
  if (adminSection) adminSection.classList.add('authenticated');
}

function showLogin() {
  const loginScreen = document.getElementById('loginScreen');
  const adminSection = document.querySelector('.admin-section');
  if (loginScreen) loginScreen.classList.remove('hidden');
  if (adminSection) adminSection.classList.remove('authenticated');
}

window.logout = async function() {
  if (authState.serverAvailable) {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
    } catch (e) {}
  }
  try { sessionStorage.removeItem(LOCAL_DEV_SESSION_KEY); } catch (e) {}
  authState.authenticated = false;
  const pwdEl = document.getElementById('loginPassword');
  if (pwdEl) pwdEl.value = '';
  await refreshAuthSession();
};

/**
 * Main DOM Init
 */
async function initAdmin() {
  clearLegacyClientCredentials();
  // Strip any legacy ?auth query parameter immediately without using it
  try {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('auth')) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  } catch (e) {}

  loadData();
  const isAuthed = await refreshAuthSession();
  if (isAuthed) {
    syncFromServerIfAvailable();
  }

  // Login / First-time setup form
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!authState.serverAvailable && !authState.localPreviewMode) {
        showToast('Server authentication is unavailable on this host.', 'error');
        return;
      }

      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const pwd = document.getElementById('loginPassword').value;
      const confirmPwd = document.getElementById('loginConfirmPassword') ? document.getElementById('loginConfirmPassword').value : '';

      if (authState.localPreviewMode && !authState.serverAvailable) {
        if (authState.needsSetup) {
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showToast('Please enter a valid admin email address.', 'error');
            return;
          }
          if (pwd.length < 6) {
            showToast('Password must be at least 6 characters long.', 'error');
            return;
          }
          if (pwd !== confirmPwd) {
            showToast('Passwords do not match. Please re-enter.', 'error');
            return;
          }
          const salt = randomHexSalt();
          const hash = await hashLocalPasswordSha256(pwd, salt);
          localStorage.setItem(LOCAL_DEV_AUTH_KEY, JSON.stringify({ email, salt, hash }));
          sessionStorage.setItem(LOCAL_DEV_SESSION_KEY, email);
          authState.authenticated = true;
          authState.needsSetup = false;
          document.getElementById('loginPassword').value = '';
          if (document.getElementById('loginConfirmPassword')) document.getElementById('loginConfirmPassword').value = '';
          updateLoginScreenMode();
          showAdmin();
          showToast('Local preview admin saved & signed in!', 'success');
          return;
        } else {
          const rec = getLocalDevAuthRecord();
          const attemptHash = rec ? await hashLocalPasswordSha256(pwd, rec.salt) : '';
          if (rec && email === rec.email && attemptHash === rec.hash) {
            sessionStorage.setItem(LOCAL_DEV_SESSION_KEY, rec.email);
            authState.authenticated = true;
            document.getElementById('loginPassword').value = '';
            showAdmin();
            showToast('Signed in (VS Code Local Preview mode)', 'success');
          } else {
            showToast('Invalid email or password.', 'error');
          }
          return;
        }
      }

      if (authState.needsSetup) {
        if (pwd.length < 6) {
          showToast('Password must be at least 6 characters long.', 'error');
          return;
        }
        if (pwd !== confirmPwd) {
          showToast('Passwords do not match. Please re-enter.', 'error');
          return;
        }
      }

      const endpoint = authState.needsSetup ? '/api/auth/setup' : '/api/auth/login';
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password: pwd })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.success) {
          const wasSetup = authState.needsSetup;
          authState.authenticated = true;
          authState.needsSetup = false;
          authState.needsEnvSetup = false;
          document.getElementById('loginPassword').value = '';
          if (document.getElementById('loginConfirmPassword')) document.getElementById('loginConfirmPassword').value = '';
          updateLoginScreenMode();
          showAdmin();
          syncFromServerIfAvailable();
          showToast(wasSetup ? 'Admin account secured & signed in!' : 'Welcome to DecorSpot Studio Admin', 'success');
        } else {
          if (data.needsSetup) {
            authState.needsSetup = true;
            updateLoginScreenMode();
          }
          if (data.needsEnvSetup) {
            authState.needsEnvSetup = true;
            updateLoginScreenMode();
          }
          showToast(data.error || 'Invalid email or password. Please check your credentials.', 'error');
        }
      } catch (err) {
        showToast('Could not reach authentication server.', 'error');
      }
    });
  }

  // Tabs switching
  document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.admin-tab-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById('tab-' + tab.dataset.tab);
      if (panel) panel.classList.add('active');
    });
  });

  // Gallery category filter pills in admin
  document.querySelectorAll('#adminGalleryFilters .category-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      document.querySelectorAll('#adminGalleryFilters .category-tag').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      currentCategoryFilter = tag.dataset.cat;
      renderPhotoGrid();
    });
  });

  // Photo upload area
  const uploadArea = document.getElementById('uploadArea');
  const fileInput = document.getElementById('photoInput');
  if (uploadArea && fileInput) {
    uploadArea.addEventListener('click', () => fileInput.click());
    uploadArea.addEventListener('dragover', (e) => { e.preventDefault(); uploadArea.classList.add('drag-over'); });
    uploadArea.addEventListener('dragleave', () => uploadArea.classList.remove('drag-over'));
    uploadArea.addEventListener('drop', (e) => {
      e.preventDefault();
      uploadArea.classList.remove('drag-over');
      handleFileUpload(e.dataTransfer.files);
    });
    fileInput.addEventListener('change', (e) => handleFileUpload(e.target.files));
  }

  const uploadBtn = document.getElementById('uploadBtn');
  if (uploadBtn) {
    uploadBtn.addEventListener('click', () => {
      if (!selectedImagesQueue.length) return;
      const cat = document.getElementById('newPhotoCategory').value;
      const size = document.getElementById('newPhotoSize').value;
      const userCaption = document.getElementById('newPhotoCaption').value.trim();

      requestSecurityConfirmation({
        icon: '🖼️',
        title: 'Confirm Photo Upload',
        desc: `Upload and publish ${selectedImagesQueue.length} photo(s) to the live website gallery?`,
        summary: [
          { label: 'Photos to Upload', value: `${selectedImagesQueue.length} image(s)` },
          { label: 'Gallery Category', value: cat },
          { label: 'Layout Size', value: size.replace('col-span-', '') },
          { label: 'Caption', value: userCaption || 'Filename defaults' }
        ],
        confirmText: 'Update Live Server',
        onConfirm: () => {
          uploadPhotos();
        }
      });
    });
  }

  // Clear all selected photos button
  const clearSelectedPhotosBtn = document.getElementById('clearSelectedPhotosBtn');
  if (clearSelectedPhotosBtn) {
    clearSelectedPhotosBtn.onclick = clearAllSelectedImages;
  }

  // Dynamically adjust preview images when size changes from dropdown
  const newPhotoSizeSelect = document.getElementById('newPhotoSize');
  if (newPhotoSizeSelect) {
    newPhotoSizeSelect.addEventListener('change', () => {
      const sz = newPhotoSizeSelect.value;
      document.querySelectorAll('#selectedQueueGrid .selected-photo-card').forEach(card => {
        card.className = `selected-photo-card size-${sz}`;
      });
    });
  }

  // Initialize Caption Presets for photo upload
  initCaptionPresets();

  // Add photo by URL
  const addPhotoByUrlBtn = document.getElementById('addPhotoByUrlBtn');
  if (addPhotoByUrlBtn) {
    addPhotoByUrlBtn.onclick = () => {
      const url = prompt('Enter Image URL (e.g. https://... or local image filename like img1.JPG):');
      if (url && url.trim()) {
        const cat = document.getElementById('newPhotoCategory').value;
        const size = document.getElementById('newPhotoSize').value;
        const cap = document.getElementById('newPhotoCaption').value.trim() || 'New story';

        requestSecurityConfirmation({
          icon: '🖼️',
          title: 'Confirm New Photo',
          desc: 'Add this image to the live website gallery?',
          summary: [
            { label: 'Image URL', value: url.trim().length > 40 ? url.trim().substring(0, 40) + '...' : url.trim() },
            { label: 'Category', value: cat },
            { label: 'Layout Size', value: size.replace('col-span-', '') },
            { label: 'Caption', value: cap }
          ],
          confirmText: 'Update Live Server',
          onConfirm: () => {
            currentData.photos.unshift({
              src: url.trim(),
              alt: cap,
              category: cat,
              size: size,
              caption: cap
            });
            saveData();
            renderPhotoGrid();
            document.getElementById('newPhotoCaption').value = '';
            showToast('New photo added to live server!', 'success');
          }
        });
      }
    };
  }

  // Add New Service Draft Card Wiring (opens form directly, verifies ONLY when saving live)
  const addServiceBtn = document.getElementById('addServiceBtn');
  const newServiceCard = document.getElementById('newServiceCard');
  const cancelNewServiceBtn = document.getElementById('cancelNewServiceBtn');
  const saveNewServiceBtn = document.getElementById('saveNewServiceBtn');
  const newSvcTitle = document.getElementById('newSvcTitle');
  const newSvcCategory = document.getElementById('newSvcCategory');
  const newSvcBadge = document.getElementById('newSvcBadge');
  const newSvcImage = document.getElementById('newSvcImage');
  const newSvcPreviewImg = document.getElementById('newSvcPreviewImg');
  const newSvcPhotoLabel = document.getElementById('newSvcPhotoLabel');
  const newSvcPickBtn = document.getElementById('newSvcPickBtn');
  const newSvcFileInput = document.getElementById('newSvcFileInput');
  const newSvcWaMsg = document.getElementById('newSvcWaMsg');
  const newSvcDesc = document.getElementById('newSvcDesc');
  const newSvcHighlights = document.getElementById('newSvcHighlights');

  function resetNewServiceForm() {
    if (newSvcTitle) newSvcTitle.value = '';
    if (newSvcCategory) newSvcCategory.value = '';
    if (newSvcBadge) newSvcBadge.value = '';
    if (newSvcImage) newSvcImage.value = '';
    if (newSvcPreviewImg) {
      newSvcPreviewImg.src = '';
      newSvcPreviewImg.style.display = 'none';
    }
    if (newSvcPhotoLabel) newSvcPhotoLabel.textContent = 'No photo chosen yet';
    if (newSvcWaMsg) newSvcWaMsg.value = '';
    if (newSvcDesc) newSvcDesc.value = '';
    if (newSvcHighlights) newSvcHighlights.value = '';
  }

  if (addServiceBtn && newServiceCard) {
    addServiceBtn.onclick = () => {
      resetNewServiceForm();
      newServiceCard.style.display = 'block';
      if (newSvcTitle) {
        newSvcTitle.focus();
        newSvcTitle.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };
  }

  if (cancelNewServiceBtn && newServiceCard) {
    cancelNewServiceBtn.onclick = () => {
      resetNewServiceForm();
      newServiceCard.style.display = 'none';
    };
  }

  if (newSvcPickBtn && newSvcFileInput) {
    newSvcPickBtn.onclick = () => newSvcFileInput.click();
    newSvcFileInput.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageToDataUrl(file);
        const friendly = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
        if (newSvcImage) newSvcImage.value = dataUrl;
        if (newSvcPreviewImg) {
          newSvcPreviewImg.src = dataUrl;
          newSvcPreviewImg.style.display = 'block';
        }
        if (newSvcPhotoLabel) newSvcPhotoLabel.textContent = friendly || 'Selected from Computer';
        showToast('Photo chosen from computer!', 'success');
      } catch (err) {
        showToast('Could not read selected image file.', 'error');
      } finally {
        newSvcFileInput.value = '';
      }
    };
  }

  if (saveNewServiceBtn) {
    saveNewServiceBtn.onclick = () => {
      const titleVal = newSvcTitle ? newSvcTitle.value.trim() : '';
      const catVal = newSvcCategory ? newSvcCategory.value.trim() : '';
      const badgeVal = newSvcBadge ? newSvcBadge.value.trim() : '';
      const imgVal = newSvcImage ? newSvcImage.value.trim() : '';
      const waVal = newSvcWaMsg ? newSvcWaMsg.value.trim() : '';
      const descVal = newSvcDesc ? newSvcDesc.value.trim() : '';
      const hlVal = newSvcHighlights
        ? newSvcHighlights.value.split('\n').map(h => h.trim()).filter(Boolean)
        : [];

      if (!titleVal) {
        showToast('Please enter a Service Title', 'error');
        if (newSvcTitle) newSvcTitle.focus();
        return;
      }
      if (!descVal) {
        showToast('Please enter a Service Description', 'error');
        if (newSvcDesc) newSvcDesc.focus();
        return;
      }
      if (!imgVal) {
        showToast('Please choose a photo from your computer for this service', 'error');
        return;
      }

      requestSecurityConfirmation({
        icon: '📸',
        title: 'Confirm New Photoshoot Service',
        desc: `Publish "${titleVal}" to the live website server?`,
        summary: [
          { label: 'Service Title', value: titleVal },
          { label: 'Category', value: catVal || 'Specialization' },
          { label: 'Selected Photo', value: newSvcPhotoLabel ? newSvcPhotoLabel.textContent : 'Uploaded Photo' }
        ],
        confirmText: 'Update Live Server',
        onConfirm: () => {
          currentData.services.push({
            id: 'svc_' + Date.now(),
            title: titleVal,
            category: catVal || 'Specialization',
            badge: badgeVal || 'Studio Session',
            desc: descVal,
            image: imgVal,
            highlights: hlVal.length ? hlVal : ['Warm studio setup', 'Guided posing & props'],
            whatsappMsg: waVal || `Hello DecorSpot! I would love to enquire about ${titleVal}.`
          });
          saveData();
          renderServices();
          resetNewServiceForm();
          if (newServiceCard) newServiceCard.style.display = 'none';
          showToast(`✓ "${titleVal}" published to live server!`, 'success');
        }
      });
    };
  }

  // Add New Package draft form workflow (only updates live server after filling & clicking Save)
  const addPackageBtn = document.getElementById('addPackageBtn');
  const newPackageCard = document.getElementById('newPackageCard');
  const cancelNewPackageBtn = document.getElementById('cancelNewPackageBtn');
  const saveNewPackageBtn = document.getElementById('saveNewPackageBtn');
  const newPkgCategory = document.getElementById('newPkgCategory');
  const newPkgLabel = document.getElementById('newPkgLabel');
  const newPkgTitle = document.getElementById('newPkgTitle');
  const newPkgPrice = document.getElementById('newPkgPrice');
  const newPkgImage = document.getElementById('newPkgImage');
  const newPkgPreviewImg = document.getElementById('newPkgPreviewImg');
  const newPkgPhotoLabel = document.getElementById('newPkgPhotoLabel');
  const newPkgPickBtn = document.getElementById('newPkgPickBtn');
  const newPkgFileInput = document.getElementById('newPkgFileInput');
  const newPkgDesc = document.getElementById('newPkgDesc');
  const newPkgCtaText = document.getElementById('newPkgCtaText');
  const newPkgCtaStyle = document.getElementById('newPkgCtaStyle');
  const newPkgPopular = document.getElementById('newPkgPopular');

  function resetNewPackageForm() {
    if (newPkgCategory) newPkgCategory.value = 'newborn';
    if (newPkgLabel) newPkgLabel.value = '';
    if (newPkgTitle) newPkgTitle.value = '';
    if (newPkgPrice) newPkgPrice.value = '';
    if (newPkgImage) newPkgImage.value = '';
    if (newPkgPreviewImg) {
      newPkgPreviewImg.src = '';
      newPkgPreviewImg.style.display = 'none';
    }
    if (newPkgPhotoLabel) newPkgPhotoLabel.textContent = 'No photo selected yet';
    if (newPkgFileInput) newPkgFileInput.value = '';
    if (newPkgDesc) newPkgDesc.value = '';
    if (newPkgCtaText) newPkgCtaText.value = 'Book This Theme';
    if (newPkgCtaStyle) newPkgCtaStyle.value = 'primary';
    if (newPkgPopular) newPkgPopular.checked = false;
  }

  if (addPackageBtn && newPackageCard) {
    addPackageBtn.onclick = () => {
      resetNewPackageForm();
      newPackageCard.style.display = 'block';
      newPackageCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      if (newPkgTitle) newPkgTitle.focus();
    };
  }

  if (cancelNewPackageBtn && newPackageCard) {
    cancelNewPackageBtn.onclick = () => {
      resetNewPackageForm();
      newPackageCard.style.display = 'none';
    };
  }

  if (newPkgPickBtn && newPkgFileInput) {
    newPkgPickBtn.onclick = () => newPkgFileInput.click();
    newPkgFileInput.onchange = async () => {
      const file = newPkgFileInput.files && newPkgFileInput.files[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageToDataUrl(file);
        if (newPkgImage) newPkgImage.value = dataUrl;
        if (newPkgPreviewImg) {
          newPkgPreviewImg.src = dataUrl;
          newPkgPreviewImg.style.display = 'block';
        }
        if (newPkgPhotoLabel) newPkgPhotoLabel.textContent = 'Selected: ' + file.name;
      } catch (err) {
        showToast('Could not read the selected image file.', 'error');
      }
      newPkgFileInput.value = '';
    };
  }

  if (saveNewPackageBtn) {
    saveNewPackageBtn.onclick = () => {
      const category = (newPkgCategory ? newPkgCategory.value : 'newborn') || 'newborn';
      const label = (newPkgLabel ? newPkgLabel.value : '').trim();
      const title = (newPkgTitle ? newPkgTitle.value : '').trim();
      const price = (newPkgPrice ? newPkgPrice.value : '').trim();
      const image = (newPkgImage ? newPkgImage.value : '').trim();
      const desc = (newPkgDesc ? newPkgDesc.value : '').trim();
      const ctaText = (newPkgCtaText ? newPkgCtaText.value : '').trim() || 'Book This Theme';
      const ctaStyle = (newPkgCtaStyle ? newPkgCtaStyle.value : 'primary') || 'primary';
      const popular = newPkgPopular ? Boolean(newPkgPopular.checked) : false;

      if (!title) {
        showToast('Please enter a Theme Package Title.', 'error');
        if (newPkgTitle) newPkgTitle.focus();
        return;
      }
      if (!price) {
        showToast('Please enter a Package Price.', 'error');
        if (newPkgPrice) newPkgPrice.focus();
        return;
      }
      if (!image) {
        showToast('Please choose a theme photo from your computer.', 'error');
        return;
      }
      if (!desc) {
        showToast('Please enter a theme description.', 'error');
        if (newPkgDesc) newPkgDesc.focus();
        return;
      }

      const finalLabel = label || (category.charAt(0).toUpperCase() + category.slice(1) + ' Theme');

      requestSecurityConfirmation({
        icon: '🎁',
        title: 'Add New Theme Package',
        desc: 'Publish this new theme package to the live website server?',
        summary: [
          { label: 'Theme Title', value: title },
          { label: 'Price', value: price },
          { label: 'Category', value: finalLabel },
          { label: 'Action', value: 'Publish to Live Website' }
        ],
        confirmText: 'Update Live Server',
        onConfirm: () => {
          currentData.packages.push({
            id: 'pkg_theme_' + Date.now(),
            category,
            label: finalLabel,
            title,
            price,
            image,
            desc,
            ctaText,
            ctaStyle,
            popular
          });
          saveData();
          renderPackages();
          resetNewPackageForm();
          if (newPackageCard) newPackageCard.style.display = 'none';
          showToast('New theme package added to live server!', 'success');
        }
      });
    };
  }

  // Add New FAQ Section Wiring
  const addFaqBtn = document.getElementById('addFaqBtn');
  const newFaqCard = document.getElementById('newFaqCard');
  const cancelNewFaqBtn = document.getElementById('cancelNewFaqBtn');
  const saveNewFaqBtn = document.getElementById('saveNewFaqBtn');
  const newFaqQ = document.getElementById('newFaqQ');
  const newFaqA = document.getElementById('newFaqA');

  if (addFaqBtn && newFaqCard) {
    addFaqBtn.onclick = () => {
      // Open the input form directly without 2-step verification
      newFaqCard.style.display = 'block';
      if (newFaqQ) {
        newFaqQ.focus();
        newFaqQ.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };
  }

  if (cancelNewFaqBtn && newFaqCard) {
    cancelNewFaqBtn.onclick = () => {
      newFaqCard.style.display = 'none';
      if (newFaqQ) newFaqQ.value = '';
      if (newFaqA) newFaqA.value = '';
    };
  }

  if (saveNewFaqBtn) {
    saveNewFaqBtn.onclick = () => {
      const qVal = newFaqQ ? newFaqQ.value.trim() : '';
      const aVal = newFaqA ? newFaqA.value.trim() : '';

      if (!qVal) {
        showToast('Please enter the question', 'error');
        if (newFaqQ) newFaqQ.focus();
        return;
      }
      if (!aVal) {
        showToast('Please enter the answer', 'error');
        if (newFaqA) newFaqA.focus();
        return;
      }

      // ONLY ask for 2-step verification when saving to live server
      requestSecurityConfirmation({
        icon: '❓',
        title: 'Confirm New FAQ',
        desc: 'Publish this new question and answer to the live website server?',
        summary: [
          { label: 'Question', value: qVal.length > 50 ? qVal.substring(0, 50) + '...' : qVal },
          { label: 'Action', value: 'Publish to live website' }
        ],
        confirmText: 'Update Live Server',
        onConfirm: () => {
          if (!currentData.faqs) currentData.faqs = [];
          currentData.faqs.push({
            q: qVal,
            a: aVal
          });
          saveData();
          renderFaqs();
          if (newFaqQ) newFaqQ.value = '';
          if (newFaqA) newFaqA.value = '';
          if (newFaqCard) newFaqCard.style.display = 'none';
          showToast('New FAQ saved and published to live server!', 'success');
        }
      });
    };
  }

  // Save Studio Settings
  const saveStudioBtn = document.getElementById('saveStudioBtn');
  if (saveStudioBtn) {
    saveStudioBtn.onclick = () => {
      const name = document.getElementById('studioName').value.trim();
      const subtitle = document.getElementById('studioSubtitle').value.trim();
      const eyebrow = document.getElementById('heroEyebrow').value.trim();
      const tagline = document.getElementById('heroTagline').value.trim();
      const desc = document.getElementById('heroDesc').value.trim();
      const booking = document.getElementById('bookingNote').value.trim();

      if (!name) {
        showToast('Studio Brand Name cannot be empty', 'error');
        return;
      }
      if (!tagline) {
        showToast('Hero Headline Tagline cannot be empty', 'error');
        return;
      }

      requestSecurityConfirmation({
        icon: '🏛️',
        badge: 'Step 2 Verification',
        badgeType: 'high',
        title: 'Confirm Studio Details & Hero Update',
        desc: 'These updates will immediately change the main hero headline, brand name, and booking notice displayed to all visitors on your live website.',
        summary: [
          { label: 'Brand Name', value: name },
          { label: 'Subtitle', value: subtitle },
          { label: 'Eyebrow', value: eyebrow },
          { label: 'Hero Tagline', value: tagline },
          { label: 'Booking Banner', value: booking },
          { label: 'Description', value: desc.length > 60 ? desc.substring(0, 60) + '...' : desc }
        ],
        confirmText: 'Update Live Server',
        onConfirm: () => {
          currentData.studio.name = name;
          currentData.studio.subtitle = subtitle;
          currentData.studio.heroEyebrow = eyebrow;
          currentData.studio.heroTagline = tagline;
          currentData.studio.heroDesc = desc;
          currentData.studio.bookingNote = booking;
          saveData();
          showToast('✓ Studio Branding & Hero published successfully!', 'success');
        }
      });
    };
  }

  // Save Features / Amenities
  const saveFeaturesBtn = document.getElementById('saveFeaturesBtn');
  if (saveFeaturesBtn) {
    saveFeaturesBtn.onclick = () => {
      const features = {
        sanitized: document.getElementById('featSanitized').checked,
        climate: document.getElementById('featClimate').checked,
        babyLed: document.getElementById('featBabyLed').checked,
        wardrobe: document.getElementById('featWardrobe').checked,
        albums: document.getElementById('featAlbums').checked,
        commercialRig: document.getElementById('featCommercialRig').checked,
        outdoorSets: document.getElementById('featOutdoorSets').checked
      };

      const activeCount = Object.values(features).filter(Boolean).length;

      requestSecurityConfirmation({
        icon: '✨',
        badge: 'Step 2 Verification',
        badgeType: 'high',
        title: 'Confirm Studio Amenities Update',
        desc: `You are updating the verified studio amenity badges shown on the homepage (${activeCount} of 7 active).`,
        summary: [
          { label: 'Active Amenities', value: `${activeCount} features enabled` },
          { label: 'Sanitized Suite', value: features.sanitized ? 'Active' : 'Disabled' },
          { label: 'Climate Control', value: features.climate ? 'Active' : 'Disabled' },
          { label: 'Baby-Led Pacing', value: features.babyLed ? 'Active' : 'Disabled' }
        ],
        confirmText: 'Update Live Server',
        onConfirm: () => {
          currentData.studio.features = features;
          saveData();
          showToast('✓ Studio amenities updated successfully!', 'success');
        }
      });
    };
  }

  // Auto-sync Clean Number when Display WhatsApp Number changes (unless customized)
  const waNumInput = document.getElementById('waNumber');
  const waCleanInput = document.getElementById('waCleanNumber');
  if (waNumInput && waCleanInput) {
    let lastDisplayDigits = waNumInput.value.replace(/\D/g, '');
    waNumInput.addEventListener('input', () => {
      const nextDigits = waNumInput.value.replace(/\D/g, '');
      const currentClean = waCleanInput.value.replace(/\D/g, '');
      if (!currentClean || currentClean === lastDisplayDigits) {
        waCleanInput.value = nextDigits;
      }
      lastDisplayDigits = nextDigits;
    });
  }

  // Save WhatsApp Integration Settings (inside WhatsApp card)
  const saveWhatsappBtn = document.getElementById('saveWhatsappBtn');
  if (saveWhatsappBtn) {
    saveWhatsappBtn.onclick = () => {
      const waNumber = (document.getElementById('waNumber')?.value || '').trim();
      let waClean = (document.getElementById('waCleanNumber')?.value || '').trim().replace(/\D/g, '');
      const waMsg = (document.getElementById('waDefaultMsg')?.value || '').trim();

      if (!waClean && waNumber) {
        waClean = waNumber.replace(/\D/g, '');
        if (waCleanInput) waCleanInput.value = waClean;
      }

      if (!waNumber || !waClean) {
        showToast('Please enter both the WhatsApp display number and clean wa.me number.', 'error');
        return;
      }

      requestSecurityConfirmation({
        icon: '💬',
        badge: 'Step 2 Verification',
        badgeType: 'crit',
        title: 'Confirm WhatsApp Integration Update',
        desc: 'All customer WhatsApp Chat, Enquiry, and Package Booking links across the live website will be updated immediately.',
        summary: [
          { label: 'WhatsApp Display', value: waNumber },
          { label: 'WhatsApp Link Target', value: `wa.me/${waClean}` },
          { label: 'Default Message', value: waMsg ? (waMsg.length > 55 ? waMsg.substring(0, 55) + '...' : waMsg) : '(Keep default)' },
          { label: 'Action', value: 'Update Live Server' }
        ],
        confirmText: 'Update Live Server',
        onConfirm: () => {
          currentData.contact.waNumber = waNumber;
          currentData.contact.waCleanNumber = waClean;
          currentData.contact.waDefaultMsg = waMsg || DEFAULT_DATA.contact.waDefaultMsg;
          saveData();
          showToast('WhatsApp integration updated on live website!', 'success');
        }
      });
    };
  }

  // Export Leads to CSV
  const exportLeadsBtn = document.getElementById('exportLeadsBtn');
  if (exportLeadsBtn) {
    exportLeadsBtn.onclick = () => {
      const leads = JSON.parse(localStorage.getItem(ENQUIRIES_KEY) || '[]');
      if (!leads.length) {
        showToast('No inquiries to export');
        return;
      }
      let csv = 'Name,Phone,Session,Notes,Date,Status\n';
      leads.forEach(l => {
        csv += `"${(l.name||'').replace(/"/g, '""')}","${(l.phone||'').replace(/"/g, '""')}","${(l.session||'').replace(/"/g, '""')}","${(l.notes||'').replace(/"/g, '""')}","${(l.date||'').replace(/"/g, '""')}","${l.status||'new'}"\n`;
      });
      const blob = new Blob([csv], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `decorspot_leads_${Date.now()}.csv`;
      a.click();
    };
  }

  // Clear Leads
  const clearLeadsBtn = document.getElementById('clearLeadsBtn');
  if (clearLeadsBtn) {
    clearLeadsBtn.onclick = () => {
      const leads = JSON.parse(localStorage.getItem(ENQUIRIES_KEY) || '[]');
      if (!leads.length) {
        showToast('No customer inquiries to clear', 'info');
        return;
      }
      requestSecurityConfirmation({
        icon: '🗑️',
        badge: 'Step 2 Verification',
        badgeType: 'dang',
        title: 'Clear All Customer Inquiries',
        desc: `Are you sure you want to delete all ${leads.length} customer inquiry records from your inbox? This cannot be undone.`,
        summary: [
          { label: 'Total Inquiries to Delete', value: `${leads.length} records` },
          { label: 'Recommended Action', value: 'Export CSV backup before clearing' }
        ],
        confirmText: 'Update Live Server',
        confirmBtnClass: 'admin-btn danger',
        onConfirm: () => {
          localStorage.removeItem(ENQUIRIES_KEY);
          renderLeads();
          showToast('Customer inquiries cleared', 'success');
        }
      });
    };
  }

  // Change Password (verified and hashed server-side)
  const changePasswordBtn = document.getElementById('changePasswordBtn');
  if (changePasswordBtn) {
    changePasswordBtn.onclick = () => {
      const curr = document.getElementById('currentPassword') ? document.getElementById('currentPassword').value : '';
      const p1 = document.getElementById('newPassword').value;
      const p2 = document.getElementById('confirmPassword').value;

      if (!curr) {
        showToast('Please enter your current password to verify identity', 'error');
        return;
      }
      if (!p1 || p1.length < 6) {
        showToast('New password must be at least 6 characters long', 'error');
        return;
      }
      if (p1 !== p2) {
        showToast('New passwords do not match. Please re-enter.', 'error');
        return;
      }

      requestSecurityConfirmation({
        icon: '🔐',
        badge: 'Confirm Change',
        badgeType: 'crit',
        title: 'Update Admin Password',
        desc: 'Confirm updating your admin login password?',
        summary: [
          { label: 'New Password Length', value: `${p1.length} characters` },
          { label: 'Effective', value: 'Immediately' }
        ],
        confirmText: 'Update Password',
        onConfirm: async () => {
          if (authState.localPreviewMode && !authState.serverAvailable) {
            const rec = getLocalDevAuthRecord();
            if (!rec) {
              showToast('No local preview account configured.', 'error');
              return;
            }
            const currHash = await hashLocalPasswordSha256(curr, rec.salt);
            if (currHash !== rec.hash) {
              showToast('Current password is incorrect.', 'error');
              return;
            }
            const nextSalt = randomHexSalt();
            const nextHash = await hashLocalPasswordSha256(p1, nextSalt);
            localStorage.setItem(LOCAL_DEV_AUTH_KEY, JSON.stringify({ email: rec.email, salt: nextSalt, hash: nextHash }));
            if (document.getElementById('currentPassword')) document.getElementById('currentPassword').value = '';
            document.getElementById('newPassword').value = '';
            document.getElementById('confirmPassword').value = '';
            showToast('✓ Local preview password updated!', 'success');
            return;
          }
          try {
            const res = await fetch('/api/auth/change-password', {
              method: 'POST',
              credentials: 'same-origin',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ currentPassword: curr, newPassword: p1 })
            });
            const data = await res.json().catch(() => ({}));
            if (res.ok && data.success) {
              if (document.getElementById('currentPassword')) document.getElementById('currentPassword').value = '';
              document.getElementById('newPassword').value = '';
              document.getElementById('confirmPassword').value = '';
              showToast('✓ Admin password updated securely on server!', 'success');
            } else {
              showToast(data.error || 'Could not update password.', 'error');
            }
          } catch (err) {
            showToast('Could not reach server to update password.', 'error');
          }
        }
      });
    };
  }

  // Listen for real-time leads from website
  window.addEventListener('decorspot-lead-added', () => {
    renderLeads();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAdmin);
} else {
  initAdmin();
}
