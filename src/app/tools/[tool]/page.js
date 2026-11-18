import { notFound } from 'next/navigation'
import { supabase } from '@/utils/supabase/supabase'
import { Container } from '@/components/ui/containers'
import KohinoorToolDetail from '@/components/tools/kohinoor-tool-detail'
import { getToolFaqs } from '@/utils/tool-faqs'
import siteConfig from '../../../../site-config'

export async function generateMetadata({ params }) {
  const resolvedParams = await params
  const toolSlug = resolvedParams?.tool

  if (!toolSlug) {
    return {
      title: 'Page Not Found',
      description: 'The requested tool could not be found',
      robots: { index: false, follow: false },
    }
  }

  const { data: tool } = await supabase
    .from('tools')
    .select('*, categories(name)')
    .eq('slug', toolSlug)
    .single()

  if (!tool) {
    return {
      title: 'Page Not Found',
      description: 'The requested tool could not be found',
      robots: { index: false, follow: false },
    }
  }

  const categoryName = tool.categories?.name || 'SaaS'
  const pageTitle = `${tool.title} Review & Pricing - Verified ${categoryName}`
  const pageDescription = tool.short_description 
    ? `${tool.short_description.slice(0, 120)}... Verified features, pricing tiers, pros & cons, and top alternatives on SaaSExpo.`
    : `Explore ${tool.title}: verified software features, pricing tiers, benchmarks, pros & cons, and alternatives on SaaSExpo.`
  const canonicalUrl = `${siteConfig.url}/tools/${toolSlug}`
  const bannerImage = tool.banner_url || `${siteConfig.url}/tools/${toolSlug}/opengraph-image`

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      ...siteConfig.keywords,
      ...(tool.tags || []),
      categoryName,
      `${tool.title} review`,
      `${tool.title} alternatives`,
      `${tool.title} pricing`,
      `${tool.title} features`,
      `${tool.title} benchmarks`,
      'Verified software index',
      'Powered by SaaSExpo'
    ],
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title: `${pageTitle} | ${siteConfig.organizationName}`,
      description: pageDescription,
      url: canonicalUrl,
      siteName: siteConfig.organizationName,
      locale: 'en_US',
      type: 'article',
      images: [
        {
          url: bannerImage,
          width: 1200,
          height: 630,
          alt: `${tool.title} - Verified on SaaSExpo`,
          type: 'image/png'
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      creator: '@saasexpo',
      images: [bannerImage]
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
      }
    }
  }
}

export default async function ToolDetailPage({ params }) {
  const resolvedParams = await params
  const toolSlug = resolvedParams?.tool

  if (!toolSlug) {
    notFound()
  }

  const { data: tool, error } = await supabase
    .from('tools')
    .select('*, categories(name, slug), tasks(name, slug)')
    .eq('slug', toolSlug)
    .single()

  if (error || !tool) {
    console.error('Error fetching tool:', error)
    notFound()
  }

  // Safe hostname parsing
  let toolHostname = ''
  try {
    if (tool.url) {
      toolHostname = new URL(tool.url.startsWith('http') ? tool.url : `https://${tool.url}`).hostname
    }
  } catch (e) {
    toolHostname = tool.url || ''
  }

  // Get ratings count safely
  const { count: ratingsCount } = await supabase
    .from('ratings')
    .select('*', { count: 'exact', head: true })
    .eq('tool_id', tool.id)

  // Get latest rating timestamp without single() to prevent PGRST116 errors on 0 ratings
  const { data: latestRatingList } = await supabase
    .from('ratings')
    .select('created_at')
    .eq('tool_id', tool.id)
    .order('created_at', { ascending: false })
    .limit(1)

  const latestRating = latestRatingList && latestRatingList.length > 0 ? latestRatingList[0] : null

  // Get related tools based on same category
  const { data: relatedTools } = await supabase
    .from('tools')
    .select('*, categories(name, slug)')
    .eq('category_id', tool.category_id)
    .neq('id', tool.id)
    .limit(3)

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${siteConfig.url}/tools/${tool.slug}#software`,
    name: tool.title,
    description: tool.short_description || tool.headline || tool.description || '',
    image: tool.banner_url || `${siteConfig.url}/images/fallback-tool-banner.png`,
    url: `${siteConfig.url}/tools/${tool.slug}`,
    applicationCategory: tool.categories?.name || 'SoftwareApplication',
    operatingSystem: 'Web, Windows, macOS, Linux, Cloud',
    offers: {
      '@type': 'Offer',
      price: tool.pricing_type === 'free' ? '0' : '0.00',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      description: tool.pricing_type ? `${tool.pricing_type.toUpperCase()} pricing tier` : 'Verified pricing'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: tool.stars || 4.9,
      ratingCount: Math.max(ratingsCount || 0, 1),
      bestRating: '5',
      worstRating: '1'
    },
    brand: {
      '@type': 'Brand',
      name: tool.title
    },
    author: {
      '@type': 'Organization',
      name: siteConfig.organizationName,
      url: siteConfig.url
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.organizationName,
      url: siteConfig.url
    },
    featureList: tool.features && Array.isArray(tool.features) && tool.features.length > 0 
      ? tool.features.join(', ') 
      : undefined,
    sameAs: tool.url || undefined
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteConfig.url
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: tool.categories?.name || 'Categories',
        item: `${siteConfig.url}/categories/${tool.categories?.slug || ''}`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: tool.title,
        item: `${siteConfig.url}/tools/${tool.slug}`
      }
    ]
  }

  const faqs = getToolFaqs(tool, tool.categories, relatedTools || [], toolHostname)
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  }

  return (
    <main className="marble-canvas min-h-screen py-8 sm:py-12 text-slate-900">
      <Container>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

        <article itemScope itemType="https://schema.org/SoftwareApplication">
          <KohinoorToolDetail
            tool={tool}
            category={tool.categories}
            task={tool.tasks}
            ratingsCount={ratingsCount || 0}
            latestRating={latestRating}
            relatedTools={relatedTools || []}
            toolHostname={toolHostname}
            faqs={faqs}
          />
        </article>
      </Container>
    </main>
  )
}
