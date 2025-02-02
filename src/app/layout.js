import siteConfig from '../../site-config';
import Layout from '../components/layout';
import '../styles/main.scss';
import { Analytics } from "@vercel/analytics/react"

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
      // images: [`${siteConfig.url}/twitter-image.jpg`],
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
    // icons: {
    //   icon: '/favicon.ico',
    //   shortcut: '/favicon-16x16.png',
    //   apple: '/apple-touch-icon.png',
    // },
    // manifest: '/site.webmanifest',
    // other: {
    //   'msapplication-TileColor': '#ffffff',
    // },
    // verification: {
    //   google: 'your-google-verification-code',
    //   yandex: 'your-yandex-verification-code',
    // },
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
    <html lang='en'>
      <body>
        <Layout>{children}</Layout>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
      <Analytics />
    </html>
  );
}