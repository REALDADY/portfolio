/**
 * Service landing pages: one page per search intent, each backed by real
 * projects from project-data.ts. Pure data — used by the page component, the
 * head tags / JSON-LD in site-config.ts and the prerender route list.
 * Every claim here must be supported by a project in the portfolio.
 */
export type ServiceKey = "web-design" | "mobile-apps" | "ecommerce";

export type ServicePage = {
  key: ServiceKey;
  path: string;
  /** Short name used in navigation and related-service links. */
  navLabel: string;
  serviceType: string;
  title: string;
  description: string;
  ogTitle: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  offerings: Array<[string, string]>;
  proofSlugs: string[];
  faqs: Array<[string, string]>;
};

export const servicePages: Record<ServiceKey, ServicePage> = {
  "web-design": {
    key: "web-design",
    path: "/web-design-dubai",
    navLabel: "Web design & development",
    serviceType: "Web design and website development",
    title: "Web Design & Development in Dubai | Mohamed Amin (real3adi)",
    description:
      "Web design and website development in Dubai: bilingual Arabic / English sites designed and built from scratch — fast, SEO-ready and supported after launch.",
    ogTitle: "Web design & website development in Dubai — Mohamed Amin (real3adi)",
    eyebrow: "Web design · Website development · Dubai, UAE",
    h1: "Web design & website development in Dubai",
    intro: [
      "I design and build websites for businesses in Dubai and across the UAE — from the first layout to the live site, its hosting and its visibility on Google. Each site is designed for your brand and built from scratch rather than adapted from a template, so it loads fast, reads properly in Arabic and English, and is easy for search engines to understand.",
      "You work directly with the person doing both the design and the development. When a website needs more than pages — an online store, customer accounts, enquiry flows or a connection to your business systems — that is built in the same project, not handed to another agency.",
    ],
    offerings: [
      ["Custom web design", "Layout, typography and visual direction designed for your brand, from desktop down to mobile."],
      ["Website development", "Fast, accessible front ends built with Astro, Next.js or React, structured so content is easy to update."],
      ["Arabic / English websites", "Right-to-left layouts, Arabic typography and the hreflang tags that tell Google which language each page is in."],
      ["Technical SEO built in", "Clean URLs, metadata, structured data, XML sitemaps and fast loading — set up during the build, not bolted on later."],
      ["Enquiries & integrations", "Enquiry and quote forms, WhatsApp and email contact, consent-managed analytics and links to the tools you already use."],
      ["Hosting, security & care", "Deployment, SSL, CDN and backups, with support and updates after the site goes live."],
    ],
    proofSlugs: ["ar-green-corporate-website", "alrawdah-public-commerce-website", "revana-bottled-water-website", "haak-solutions"],
    faqs: [
      ["How much does a website cost in Dubai?", "It depends on the number of pages, languages and features such as e-commerce, customer accounts or integrations. Send a short brief through the form below and you will get a quote for exactly that scope."],
      ["How long does it take to build a website?", "It depends on the scope and on how quickly content and approvals come together. You get a timeline with the quote, and the site is reviewed with you at the design stage before development starts."],
      ["Do you build Arabic and English websites?", "Yes. Sites such as AR Green and Alrawdah Springs run in both languages, with right-to-left layouts, Arabic typography and the language tags search engines need."],
      ["Will my website be optimised for Google?", "Technical SEO is part of every build: fast pages, clean URLs, metadata, structured data, sitemaps and language tags. Rankings also depend on content and links over time, so you also get clear next steps after launch."],
      ["Can you redesign an existing website?", "Yes — including moving the content across and keeping existing URLs or redirects in place so the search visibility you already have is not lost."],
      ["Do you work with businesses outside Dubai?", "Yes. Projects cover businesses across the UAE, and work can be run remotely with calls and shared previews."],
    ],
  },
  "mobile-apps": {
    key: "mobile-apps",
    path: "/mobile-app-development-dubai",
    navLabel: "Mobile app development",
    serviceType: "Mobile app development (iOS and Android)",
    title: "Mobile App Development in Dubai — iOS & Android | Mohamed Amin",
    description:
      "iOS and Android app development in Dubai — customer apps with Apple Pay, tabby, maps and live order tracking, plus the backend and admin behind them.",
    ogTitle: "Mobile app development in Dubai (iOS & Android) — Mohamed Amin (real3adi)",
    eyebrow: "iOS & Android app development · Dubai, UAE",
    h1: "Mobile app development in Dubai — iOS & Android",
    intro: [
      "I build mobile apps for UAE businesses on iOS and Android, together with the backend, admin platform and integrations they need to run. The Alrawdah Springs customer app — live on the App Store and Google Play — is a working example: sign-in, catalogue, cart, map-based delivery addresses, Apple Pay and tabby payments, and live order tracking.",
      "One person owns the product from screen design to API to release, so decisions are not lost between a design studio, an app agency and a backend team.",
    ],
    offerings: [
      ["iOS & Android apps", "One product for both platforms, designed around how customers in the UAE order, pay and get deliveries."],
      ["App UX & UI design", "Flows and screens shaped around the fastest path to a completed order or task, in Arabic and English."],
      ["UAE payments", "Card payments, Apple Pay and tabby, plus cash or card on delivery where the business needs it."],
      ["Maps, delivery & tracking", "Exact-door address pins on a map, delivery windows and live order status from confirmation to doorstep."],
      ["Backend, APIs & admin", "Accounts, catalogue, cart, promotions and orders on PostgreSQL / Supabase, with an admin platform for your team."],
      ["Sign-in & notifications", "Sign in with Apple, Google or phone number, and push notifications for order updates and offers."],
    ],
    proofSlugs: ["alrawdah-digital-commerce-platform", "independent-delivery-management-platform", "delivery-operations-dispatch-console"],
    faqs: [
      ["Do you build apps for both iOS and Android?", "Yes. The Alrawdah Springs customer app is live on both the App Store and Google Play."],
      ["Can the app take payments in the UAE?", "Yes — card payments, Apple Pay and tabby, as well as cash or card on delivery. All of these run in the live Alrawdah Springs app."],
      ["Do you also build the backend and admin panel?", "Yes. The APIs, database, admin platform and push notifications are part of the same project, so the app and the operations behind it fit together."],
      ["Can the app connect to our existing systems?", "Yes. Apps and their backends can connect to existing APIs, WhatsApp messaging or ERP systems — the delivery platform in the portfolio is designed to synchronise with SAP Business One."],
      ["Is publishing to the App Store and Google Play included?", "Yes. Preparing, testing and releasing the app to both stores is part of the project."],
      ["How much does app development cost in Dubai?", "It depends on the features — payments, maps, accounts, admin and integrations. Send a short brief through the form below and you will get a quote for that scope."],
    ],
  },
  ecommerce: {
    key: "ecommerce",
    path: "/ecommerce-website-development-dubai",
    navLabel: "E-commerce development",
    serviceType: "E-commerce website development",
    title: "E-commerce Website Development in Dubai | Mohamed Amin (real3adi)",
    description:
      "E-commerce website development in Dubai: bilingual online stores with UAE payments, delivery and VAT-ready checkout — custom-built or headless Shopify.",
    ogTitle: "E-commerce website development in Dubai — Mohamed Amin (real3adi)",
    eyebrow: "E-commerce website development · Dubai, UAE",
    h1: "E-commerce website development in Dubai",
    intro: [
      "I build online stores for UAE businesses — the storefront, the checkout and the delivery and order flows behind them. Stores are bilingual, fast and structured for search, with the payment methods customers in the UAE actually use.",
      "Depending on the business, that means a custom commerce platform like the Alrawdah Springs website, or a fully designed headless storefront on the Shopify Storefront API like Kifaya — and, when you need one, a mobile app running on the same products, customers and orders.",
    ],
    offerings: [
      ["Custom online stores", "Catalogue, cart, customer accounts and order tracking built around your products and how you deliver them."],
      ["Headless Shopify", "A fully designed React storefront on the Shopify Storefront API, with Shopify still managing products and orders."],
      ["UAE checkout", "Card payments, Apple Pay, tabby and cash on delivery, with VAT-inclusive totals and free-delivery thresholds."],
      ["Delivery & orders", "Delivery addresses, areas and windows, order status for customers and order management for your team."],
      ["Arabic / English & SEO", "Bilingual product pages, structured data, regional landing pages and fast loading for search and conversion."],
      ["Store + app on one backend", "Add an iOS and Android app that shares the same catalogue, customers and orders as the website."],
    ],
    proofSlugs: ["alrawdah-public-commerce-website", "alrawdah-digital-commerce-platform", "kifaya-streetwear-storefront", "sahaba-water"],
    faqs: [
      ["Should my store be custom-built or on Shopify?", "Shopify is quicker to launch and easy to manage for most product catalogues. A custom platform makes sense when you need your own delivery logic, subscriptions or deeper integrations. Both are built here, and the recommendation comes after looking at your products and operations."],
      ["Which payment methods can my store accept?", "Card payments, Apple Pay, tabby and cash on delivery — the same options running in the Alrawdah Springs app."],
      ["Can the store handle VAT and delivery fees?", "Yes. Prices and totals can be shown VAT-inclusive, with delivery fees, free-delivery thresholds, promo codes and delivery windows."],
      ["Will my product pages show up on Google?", "Stores are built with structured data, clean product URLs, sitemaps and regional landing pages so search engines can understand and list your products."],
      ["Can you add a mobile app to my store later?", "Yes. A mobile app can run on the same backend as the website, so products, customers and orders stay in one place."],
      ["How much does an e-commerce website cost in Dubai?", "It depends on the catalogue size, languages, payment and delivery requirements and integrations. Send a short brief through the form below and you will get a quote for that scope."],
    ],
  },
};

export const serviceList: ServicePage[] = Object.values(servicePages);
