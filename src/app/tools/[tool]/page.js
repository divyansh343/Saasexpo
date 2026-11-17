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
      description: 'The requested tool could not be found'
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
      description: 'The requested tool could not be found'
    }
  }

  const categoryName = tool.categories?.name || 'SaaS'
  const pageTitle = `${tool.title} - Best ${categoryName} Software Benchmark`
  const pageDescription = tool.short_description 
    ? `${tool.short_description} Detailed pricing, features, pros & cons, verified reviews, and top alternatives on SaaSExpo.`
    : `Explore ${tool.title} features, pricing tiers, benchmarks, and community reviews. Verified by SaaSExpo.`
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
      'Kohinoor software index',
      'Powered by SaaSExpo'
    ],
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title: pageTitle,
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
          alt: `${tool.title} - Verified on SaaSExpo`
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
    name: tool.title,
    description: tool.short_description || tool.description || '',
    image: tool.banner_url || siteConfig.defaultImage,
    applicationCategory: tool.categories?.name || 'Software',
    operatingSystem: 'Web, Windows, macOS, Linux',
    offers: {
      '@type': 'Offer',
      price: tool.pricing_type === 'free' ? '0' : 'Varies',
      priceCurrency: 'USD'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: tool.stars || 5,
      ratingCount: ratingsCount || 1,
      bestRating: '5',
      worstRating: '1'
    },
    brand: {
      '@type': 'Brand',
      name: tool.title
    },
    sameAs: tool.url || ''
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
    <div className="marble-canvas min-h-screen py-8 sm:py-12 text-slate-900">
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
    </div>
  )
}
