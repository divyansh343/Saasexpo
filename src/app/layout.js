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
    title: siteConfig.title,
    description: siteConfig.tagline,
    metadataBase: new URL(siteConfig.url),
    keywords: [
      "AI Tools Directory",
      "SaaS Software List",
      "Software Catalog",
      "Best AI Applications",
      "SaaS Platform Directory"
    ],
    openGraph: {
      title: siteConfig.title,
      description: siteConfig.tagline,
      url: siteConfig.url,
      siteName: siteConfig.title,
      images: [
        {
          url: `${siteConfig.url}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: siteConfig.title,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: siteConfig.title,
      description: siteConfig.tagline,
      creator: '@yourtwitterhandle',
    },
    alternates: {
      canonical: canonicalUrl.toString(),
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
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.title,
    url: siteConfig.url,
    description: siteConfig.tagline,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteConfig.url}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };

  return (
    <html lang='en' className={`${jakarta.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased bg-slate-50 text-slate-900">
        <Layout>{children}</Layout>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Analytics />
      </body>
    </html>
  );
}