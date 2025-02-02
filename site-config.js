
const siteConfig = {
  // Primary Site Identity
  title: "SaasExpo - AI & SaaS Tools Directory",
  shortTitle: "SaasExpo",
  tagline: 'Discover, Compare, and Implement the Best AI & SaaS Solutions for Your Business',
  url: 'https://saasexpo.org',
  baseUrl: '/',
  
  // Organization Details
  organizationName: 'SaasExpo',
  projectName: 'saasexpo-platform',
  copyright: `© 2025 SaaSEXPO - All Rights Reserved`,
  
  // SEO & Content
  keywords: [
    "AI Tools Directory",
    "SaaS Software Catalog",
    "Business Software Solutions",
    "Cloud Software Comparison",
    "Enterprise SaaS Tools",
    "AI Application Marketplace"
  ],
  category: "Technology & Software",
  
  // Social & Support
  email: 'support@saasexpo.org',
  socials: {
    twitter: 'https://twitter.com/saasexpo',
    linkedin: 'https://linkedin.com/company/saasexpo',
    facebook: 'https://facebook.com/saasexpo',
    github: 'https://github.com/saasexpo'
  },
  
  // Technical SEO
  defaultImage: '/images/og-default.jpg',
  logo: '/images/logo.svg',
  
  // Localization
  defaultLocale: 'en',
  // supportedLocales: ['en', 'es', 'fr'],
  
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