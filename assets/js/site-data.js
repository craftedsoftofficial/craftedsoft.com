/* =====================================================================
   CraftedSoft: site data. EDIT THIS FILE to change contact details or
   add a product. Everything else (menus, product grids, footer)
   updates by itself.
   ===================================================================== */
window.CS_SITE = {
  /* Search engines and link previews. tools/build.mjs turns this into <title>, description, canonical,
     robots, Open Graph / Twitter tags, JSON-LD, sitemap.xml and robots.txt. Run the build after editing.
       siteUrl:  the preferred production address (https, www, trailing slash). Every canonical URL,
                 sitemap entry and structured-data @id is built from it.
       googleSiteVerification: the content="…" value of the Search Console HTML-tag method ('' = none;
                 not needed if you verify with a DNS record instead).
       pages:    per-page overrides, keyed by the page's <body data-page="…">. Anything left out falls back
                 to the page's own <title> / <meta name="description"> and the defaults here.
                 title, description, ogImage (path from the site root), robots ('index, follow' by default). */
  seo: {
    siteName: 'CraftedSoft',
    // Live on GitHub Pages for now. When www.craftedsoft.com is connected (GitHub repo → Settings → Pages →
    // Custom domain), change this to 'https://www.craftedsoft.com/' and rebuild.
    siteUrl: 'https://craftedsoftofficial.github.io/craftedsoft.com/',
    defaultTitle: 'CraftedSoft | Business Software Solutions',
    defaultDescription: 'CraftedSoft builds offline billing, POS, inventory, PG & hostel management and custom business software for shops, restaurants and hostels in India.',
    defaultImage: 'assets/img/og/craftedsoft.png',
    locale: 'en_IN',
    twitterCard: 'summary_large_image',
    googleSiteVerification: 'a2pq9HVJdAvfmMZn22Q0_IjfTq9WjEcXGgLEQ5csCDE',
    pages: {
      home: {
        title: 'Billing Software for Shops, Restaurants & PGs | CraftedSoft',
        description: 'Offline billing, inventory and PG management software for Indian shops, restaurants and hostels, plus custom software. Set up and supported by our team.'
      },
      about: {
        title: 'About CraftedSoft | Software Development Company in India',
        description: 'CraftedSoft is a software development company in India building billing, inventory and business software. We design, build, install and support it all.'
      },
      services: {
        title: 'Custom Software Development Services | CraftedSoft',
        description: 'Custom software development for Indian businesses: billing, inventory, GST and reports built around how you work, with installation, training and support.'
      },
      products: {
        title: 'Business Software: ChitTill, Platella & Kiravo | CraftedSoft',
        description: 'Ready-made software from CraftedSoft: ChitTill for clothing stores, Platella for restaurants, Kiravo for PGs and hostels. Offline, with a free trial.'
      },
      'product-chittill': {
        title: 'ChitTill: Retail Billing & Inventory Software | CraftedSoft',
        description: 'ChitTill is offline retail billing and inventory software for clothing stores in India: sizes and colours, GST, offers, loyalty, barcode labels, day close.',
        ogImage: 'assets/img/og/chittill.png'
      },
      'product-platella': {
        title: 'Platella: Restaurant POS & Billing Software | CraftedSoft',
        description: 'Platella is offline restaurant POS and billing software: tables and KOTs, a kitchen screen, a captain app for waiters, table QR ordering and GST.',
        ogImage: 'assets/img/og/platella.png'
      },
      'product-kiravo': {
        title: 'Kiravo: PG & Hostel Management Software | CraftedSoft',
        description: 'Kiravo is offline PG and hostel management software: beds and rooms, tenants, rent bills with UPI receipts, food, electricity, staff and a tenant app.',
        ogImage: 'assets/img/og/kiravo.png'
      },
      contact: {
        title: 'Contact CraftedSoft | Book a Free Demo',
        description: 'Contact CraftedSoft to book a free demo, ask for a quote or tell us about the software you need. You talk directly with the engineers who build it.'
      }
    },
    /* Services described on services/index.html, published as Schema.org Service entries on that page.
       Keep these in step with the visible text on the page. */
    services: [
      { name: 'Custom software development', description: 'Billing, inventory, GST and business software designed and built around how your business works.' },
      { name: 'Software installation and training', description: 'Installation at your shop, data moved over, printers and scanners set up and staff trained.' },
      { name: 'Software support', description: 'Ongoing support from the engineers who built your software.' },
      { name: 'Ready-made business software', description: 'ChitTill for clothing stores, Platella for restaurants and Kiravo for PGs and hostels, tailored to your business.' }
    ]
  },

  /* Analytics, all through Google Tag Manager (GA4 and Microsoft Clarity are added as tags inside GTM, not here).
       enabled:            false removes the GTM snippet from every page.
       googleTagManagerId: 'GTM-XXXXXXX'. Until a real ID is set, no tracking code is output.
       googleAnalyticsId / clarityId: for reference only (they are configured inside GTM); not used by the build.
       hosts:              GTM loads only on these hostnames, so local previews and staging copies are never counted.
                           Defaults to the host of seo.siteUrl.
     Events (click_demo, generate_lead, …) are pushed to window.dataLayer by assets/js/main.js; see
     docs/analytics-and-seo.md for the GTM triggers and tags. */
  analytics: {
    enabled: true,
    googleTagManagerId: 'GTM-N9ND7WPC',
    googleAnalyticsId: 'G-G38G8WM7EZ',
    clarityId: '',
    hosts: ['craftedsoftofficial.github.io', 'www.craftedsoft.com']
  },

  /* Colour scheme. The site's layout is fixed; its colours come from a scheme.
     scheme:  the default for every visitor ('violet' = the CraftedSoft brand colours, same as the logo).
     schemes: the choices in the colour button in the header (visitors' picks are remembered on their device).
              Each has three colours (a gradient, start to end); 'mono: true' means black & white instead of colour.
     picker:  false hides the colour button, so everyone sees the default scheme. */
  theme: {
    scheme: 'violet',
    picker: true,
    schemes: [
      { id: 'violet', name: 'Violet', colors: ['#4b3cc4', '#5b49d6', '#8b7cff'] },
      { id: 'mono', name: 'Mono', colors: ['#18181b', '#52525b', '#a1a1aa'], mono: true },
      { id: 'aurora', name: 'Aurora', colors: ['#6d5dfc', '#c056f5', '#ff6fa8'] },
      { id: 'ocean', name: 'Ocean', colors: ['#0ea5e9', '#6366f1', '#a855f7'] },
      { id: 'forest', name: 'Forest', colors: ['#10b981', '#14b8a6', '#0ea5e9'] },
      { id: 'sunset', name: 'Sunset', colors: ['#f59e0b', '#f43f5e', '#ec4899'] }
    ]
  },

  /* Contact details. Leave a value empty ('') to hide it.
     whatsapp: country code + number, digits only, e.g. '919876543210'.
     When whatsapp is set, the floating WhatsApp button and the contact form open WhatsApp;
     until then the button explains that the number is coming soon. */
  contact: {
    email: 'craftedsoftofficial@gmail.com',
    phone: '+91 90809 74663',
    whatsapp: '919080974663',
    location: 'India',
    hours: 'Mon–Sat, 9:30 am – 7:00 pm'
  },

  /* Business details used in the Privacy Policy, Terms and other legal pages (legal/).
     Fill these in, then run the build. Empty values are left out of the pages gracefully. */
  legal: {
    businessName: 'CraftedSoft',     // registered/trade name as on your invoices
    businessType: '',                // e.g. 'a partnership firm' or 'a private limited company'
    address: '',                     // registered address
    gstin: '',                       // GSTIN, if registered
    jurisdiction: '',                // city for courts, e.g. 'Coimbatore, Tamil Nadu'
    grievanceOfficer: '',            // name of the person who handles privacy/grievance requests
    grievanceEmail: '',              // defaults to contact.email when empty
    updated: '21 November 2026'      // "last updated" date shown on every legal page
  },

  /* Products, in display order. The first `featured: true` product gets the
     large card on the home page. To add a product:
       1. copy the folder products/chittill/ to products/<slug>/ and edit its index.html,
       2. put its images in assets/img/<slug>/,
       3. add an entry below. */
  products: [
    {
      slug: 'chittill',
      name: 'ChitTill',
      tagline: 'Billing made for clothing stores',
      summary:
        'Fast, offline billing and stock for apparel and men’s wear shops: sizes and colours, GST, offers, loyalty, barcode labels and day close.',
      category: 'Billing & POS',
      // Products page: the industry chip it is filed under, its card colour, the trial line and extra search words.
      industry: 'Retail',
      audience: 'I run a shop', // label on the Products page switcher
      accent: '#5b49d6',
      trial: '7-day free trial',
      keywords: 'shop store clothing apparel garments mens wear textile footwear barcode labels gst pos',
      status: 'available', // 'available' | 'soon'
      platform: 'Windows desktop',
      featured: true,
      icon: 'assets/img/chittill/chittill-icon.webp',
      image: 'assets/img/chittill/dashboard-sm.webp',
      imageDark: 'assets/img/chittill/dark-dashboard-sm.webp',
      tags: ['Works offline', 'GST-ready', 'Barcode & labels'],
      // Shown on the Products page spotlight. Icons: zap, grid, landmark, percent, users, db, printer, ...
      highlights: [
        { icon: 'zap', title: 'Keyboard-first counter', text: 'Scan, pick size and colour, and bill in seconds.' },
        { icon: 'grid', title: 'Stock by size & colour', text: 'Live stock for every variant, right at billing.' },
        { icon: 'landmark', title: 'GST done right', text: 'CGST/SGST or IGST, HSN codes and auditor-ready reports.' }
      ],
      facts: [
        ['monitor', 'Windows 10 & 11'],
        ['wifioff', 'Works offline'],
        ['calendar', '7-day free trial']
      ],
      // Download button (product page, plans, Products page). Remove this block to hide all download buttons.
      download: {
        // Direct link to the installer on GitHub Releases (starts the download).
        // For a new version: upload the new setup file to a new release, then update url, version and size here.
        //   (Or use '#' to show a "download coming soon" message instead.)
        url: 'https://github.com/craftedsoftofficial/chittill-releases/releases/download/v1.2.0/ChitTill-Final.zip',
        label: 'Download for Windows',
        version: 'v1.2.0',
        platform: 'Windows 10 & 11 · 64-bit',
        size: '124 MB'
      },
      url: 'products/chittill/'
    },
    {
      slug: 'platella',
      name: 'Platella',
      tagline: 'Billing made for restaurants',
      summary:
        'Offline billing for restaurants, cafés, bakeries and bars: tables and KOTs, a kitchen screen, waiters ordering on their phones, table QR ordering and restaurant GST.',
      category: 'Billing & POS',
      industry: 'Restaurants & cafés',
      audience: 'I run a restaurant',
      accent: '#f26b1d',
      trial: '14-day free trial',
      keywords: 'restaurant cafe bakery bar hotel food kot kitchen display tables waiter captain qr menu gst pos',
      isNew: true, // shows a "New" badge on its card
      status: 'available',
      platform: 'Windows desktop',
      icon: 'assets/img/platella/platella-icon.webp',
      image: 'assets/img/platella/tables-sm.webp',
      imageDark: 'assets/img/platella/dark-tables-sm.webp',
      tags: ['Tables & KOTs', 'Kitchen screen', 'QR ordering'],
      highlights: [
        { icon: 'grid', title: 'Tables & KOTs', text: 'Every table’s status, KOTs per kitchen station, move, merge and split.' },
        { icon: 'monitor', title: 'Kitchen screen', text: 'Colour-coded tickets on any TV or tablet over your Wi-Fi.' },
        { icon: 'users', title: 'Captain app & table QR', text: 'Waiters order on their phones; guests scan, see the menu and order.' }
      ],
      facts: [
        ['monitor', 'Windows 10 & 11'],
        ['wifioff', 'Works offline'],
        ['calendar', '14-day free trial']
      ],
      // Direct link to the installer on GitHub Releases (starts the download).
      // For a new version: upload the new setup file to a new release, then update url, version and size here.
      download: {
        url: 'https://github.com/craftedsoftofficial/platella-releases/releases/download/v0.1.0/Platella-Setup.exe', // this release now holds the 0.2.1 installer
        label: 'Download for Windows',
        version: 'v0.2.1',
        platform: 'Windows 10 & 11 · 64-bit',
        size: '121 MB'
      },
      url: 'products/platella/'
    },
    {
      slug: 'kiravo',
      name: 'Kiravo',
      tagline: 'Rent and tenants for PGs and hostels',
      summary:
        'Offline management for PGs and hostels: beds and rooms, tenants, rent bills with UPI receipts and WhatsApp reminders, food, electricity, staff and a tenant app.',
      category: 'PG & hostel management',
      industry: 'PGs & hostels',
      audience: 'I run a PG or hostel',
      for: 'For PGs & hostels', // short label in the menus
      accent: '#2563eb',
      trial: '14-day free trial',
      keywords: 'pg paying guest hostel co-living rent tenant bed room beds food mess electricity meter staff salary upi receipt whatsapp tenant app',
      isNew: true,
      status: 'available',
      platform: 'Windows desktop',
      icon: 'assets/img/kiravo/kiravo-icon.webp',
      image: 'assets/img/kiravo/properties-sm.webp',
      imageDark: 'assets/img/kiravo/dark-properties-sm.webp',
      tags: ['Beds & rent', 'UPI receipts', 'Tenant app'],
      highlights: [
        { icon: 'grid', title: 'Every bed at a glance', text: 'Live bed maps per property: occupied, on notice and vacant.' },
        { icon: 'wallet', title: 'Rent that collects itself', text: 'Monthly bills, UPI QR receipts and WhatsApp reminders.' },
        { icon: 'users', title: 'A tenant app', text: 'Tenants see dues, pay by UPI and raise complaints on their phones.' }
      ],
      facts: [
        ['monitor', 'Windows 10 & 11'],
        ['wifioff', 'Works offline'],
        ['calendar', '14-day free trial']
      ],
      // Direct link to the installer on GitHub Releases (starts the download).
      // For a new version: upload the new setup file to a new release, then update url, version and size here.
      download: {
        url: 'https://github.com/craftedsoftofficial/kiravo-releases/releases/download/v0.1.1/Kiravo-Setup.exe',
        label: 'Download for Windows',
        version: 'v0.1.1',
        platform: 'Windows 10 & 11 · 64-bit',
        size: '118 MB'
      },
      url: 'products/kiravo/'
    }
    /* To add another product, copy one of the entries above, give it its own slug, images and page. */
  ]
}
