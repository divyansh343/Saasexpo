const siteConfig = {
  // Primary Site Identity
  title: "SaaSExpo - Next-Gen Software Nexus | Verified SaaS & AI Directory",
  shortTitle: "SaaSExpo",
  version: "2.5.0",
  tagline: "Discover, compare, and benchmark 500+ verified SaaS software and AI tools. Real pricing, pros, cons, and founder spotlights. Verified by SaaSExpo.",
  url: 'https://saasexpo.org',
  baseUrl: '/',
  
  // Organization Details
  organizationName: 'SaaSExpo',
  projectName: 'saasexpo-nexus',
  copyright: `© 2026 SaaSExpo - All Rights Reserved`,
  
  // SEO & Content
  keywords: [
    "AI Tools Directory",
    "SaaS Software Catalog",
    "Powered by SaaSExpo",
    "Business Software Solutions",
    "Verified Developer Tools",
    "Best AI Software 2026",
    "Top SaaS Applications",
    "AI Agents Directory",
    "Generative AI Tools",
    "Software Comparison & Reviews",
    "SaaS Founder Sponsorship",
    "Free AI Generators"
  ],
  category: "Technology & Software",
  
  // Social & Support
  email: 'support@saasexpo.org',
  socials: {
    twitter: 'https://twitter.com/saasexpo',
    linkedin: 'https://linkedin.com/company/saasexpo',
    github: 'https://github.com/saasexpo'
  },
  
  // Technical SEO
  defaultImage: '/images/og-default.png',
  logo: '/images/logo.svg',
  logoPng: '/images/logo.png',
  
  // Localization
  defaultLocale: 'en',
  
  // Analytics
  gtmId: 'GTM-XXXXXXX',
  hotjarId: 'XXXXXXX'
};

// Additional SEO Metadata
siteConfig.schema = {
  organization: {
    name: siteConfig.organizationName,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logo}`,
    sameAs: Object.values(siteConfig.socials)
  },
  website: {
    name: siteConfig.title,
    description: siteConfig.tagline,
    inLanguage: siteConfig.defaultLocale,
    url: siteConfig.url
  }
};

module.exports = siteConfig;
