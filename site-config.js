const siteConfig = {
  // Primary Site Identity
  title: "SaaSExpo - Next-Gen Software Nexus | Powered by SaaSExpo",
  shortTitle: "SaaSExpo",
  version: "2.5.0",
  tagline: "The Premier Verified Directory for Next-Gen SaaS & AI Tools. High-converting $199 60-day partner spotlights.",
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
    "SaaS Founder Sponsorship"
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
