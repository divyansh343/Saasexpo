import { Plus_Jakarta_Sans, Outfit } from 'next/font/google'
import siteConfig from '../../site-config';
import Layout from '../components/layout';
import '../styles/main.scss';
import { Analytics } from "@vercel/analytics/react"

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-outfit',
})

// Generate dynamic metadata for SEO
export const generateMetadata = () => {
  const canonicalUrl = siteConfig.url;
  
  return {
    title: {
      default: siteConfig.title,
      template: `%s | ${siteConfig.organizationName}`
    },
    description: siteConfig.tagline,
    metadataBase: new URL(siteConfig.url),
    keywords: [
      "AI Tools Directory",
      "SaaS Software List",
      "Software Catalog",
      "Best AI Applications",
      "SaaS Platform Directory",
      "Powered by SaaSExpo",
      "Founder Software Sponsorship",
      "Next-Gen SaaS Directory"
    ],
    openGraph: {
      title: siteConfig.title,
      description: siteConfig.tagline,
      url: siteConfig.url,
      siteName: siteConfig.organizationName,
      images: [
        {
          url: `${siteConfig.url}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: siteConfig.title,
        },
        {
          url: `${siteConfig.url}/images/og-default.png`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.organizationName} Verified Directory`,
        }
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: siteConfig.title,
      description: siteConfig.tagline,
      creator: '@saasexpo',
      images: [`${siteConfig.url}/opengraph-image`],
    },
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
};

export default function RootLayout({ children }) {
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.organizationName,
    url: siteConfig.url,
    description: siteConfig.tagline,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteConfig.url}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.organizationName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo.svg`,
    sameAs: Object.values(siteConfig.socials),
    contactPoint: {
      '@type': 'ContactPoint',
      email: siteConfig.email,
      contactType: 'customer support'
    }
  };

  return (
    <html lang='en' className={`${jakarta.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased bg-[#f8fafc] text-slate-900 selection:bg-sky-500 selection:text-white min-h-screen">
        <Layout>{children}</Layout>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
