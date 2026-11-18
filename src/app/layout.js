import { Plus_Jakarta_Sans, Outfit } from 'next/font/google'
import siteConfig from '../../site-config';
import Layout from '../components/layout';
import '../styles/main.scss';
import { Analytics } from "@vercel/analytics/react"

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
})

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0071e3' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

// Generate dynamic metadata for SEO
export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.organizationName}`
  },
  description: siteConfig.tagline,
  applicationName: siteConfig.organizationName,
  authors: [{ name: `${siteConfig.organizationName} Editorial Team`, url: siteConfig.url }],
  creator: siteConfig.organizationName,
  publisher: siteConfig.organizationName,
  category: 'technology',
  keywords: siteConfig.keywords,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.tagline,
    url: siteConfig.url,
    siteName: siteConfig.organizationName,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${siteConfig.organizationName} - Next-Gen Software Nexus`,
        type: 'image/png'
      },
      {
        url: `${siteConfig.url}/images/og-default.png`,
        width: 1200,
        height: 630,
        alt: `${siteConfig.organizationName} Verified Directory`,
        type: 'image/png'
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.tagline,
    site: '@saasexpo',
    creator: '@saasexpo',
    images: [`${siteConfig.url}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/images/logo.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/images/logo.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({ children }) {
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: siteConfig.organizationName,
    url: siteConfig.url,
    description: siteConfig.tagline,
    inLanguage: 'en-US',
    publisher: {
      '@type': 'Organization',
      name: siteConfig.organizationName,
      url: siteConfig.url,
      logo: `${siteConfig.url}/images/logo.png`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteConfig.url}/?search={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  };

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.organizationName,
    url: siteConfig.url,
    logo: {
      '@type': 'ImageObject',
      url: `${siteConfig.url}/images/logo.png`,
      width: 512,
      height: 512,
    },
    description: siteConfig.tagline,
    sameAs: Object.values(siteConfig.socials),
    knowsAbout: [
      'Software as a Service',
      'Artificial Intelligence',
      'Generative AI',
      'Developer Tools',
      'Productivity Applications',
      'Software Directory Benchmarks'
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: siteConfig.email,
      contactType: 'customer support',
      availableLanguage: ['English']
    }
  };

  return (
    <html lang="en" className={`${jakarta.variable} ${outfit.variable}`}>
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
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
