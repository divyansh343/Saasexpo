import { notFound } from 'next/navigation'
import ToolCard from '@/components/tools/toolcard'
import { supabase } from '@/utils/supabase/supabase'
import { Box } from 'lucide-react'
import Hero from '@/components/ui/home/hero'
import { Container } from '@/components/ui/containers'
import siteConfig from '../../../../site-config'

export async function generateMetadata({ params }) {
  const resolvedParams = await params
  const categorySlug = resolvedParams?.category

  if (!categorySlug) {
    return {
      title: 'Category Not Found',
      description: 'The requested category could not be found',
      robots: { index: false, follow: false }
    }
  }

  const { data: category } = await supabase
    .from('categories')
    .select('name')
    .eq('slug', categorySlug)
    .single()

  if (!category) {
    return {
      title: 'Category Not Found',
      description: 'The requested category could not be found',
      robots: { index: false, follow: false }
    }
  }

  const pageTitle = `Best ${category.name} Software & AI Tools`
  const pageDescription = `Compare verified ${category.name.toLowerCase()} software and AI tools. Audited pricing, key features, pros, cons, and alternatives on SaaSExpo.`
  const canonicalUrl = `${siteConfig.url}/categories/${categorySlug}`
  const ogImage = `${siteConfig.url}/categories/${categorySlug}/opengraph-image`

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      ...siteConfig.keywords,
      category.name,
      `${category.name} tools`,
      `${category.name} software`,
      `best ${category.name}`,
      `${category.name} directory`
    ],
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title: `${pageTitle} | ${siteConfig.organizationName}`,
      description: pageDescription,
      url: canonicalUrl,
      siteName: siteConfig.organizationName,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `Best ${category.name} Software on SaaSExpo`,
          type: 'image/png'
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [ogImage]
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

export default async function CategoryPage({ params }) {
  const resolvedParams = await params
  const categorySlug = resolvedParams?.category

  const { data: category, error: categoryError } = await supabase
    .from('categories')
    .select('id, name, slug')
    .eq('slug', categorySlug)
    .single()

  if (categoryError || !category) {
    notFound()
  }

  const { data: tools } = await supabase
    .from('tools')
    .select(`
      id, 
      title,
      slug,
      short_description,
      description,
      headline,
      url,
      banner_url,
      logo_url,
      category_id,
      task_id,
      tags,
      features,
      pricing_type,
      verified,
      flames,
      stars,
      pros,
      cons,
      created_at,
      updated_at
    `)
    .eq('category_id', category.id)

  const toolList = tools || []

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteConfig.url}/categories/${category.slug}#collection`,
    name: `Best ${category.name} Software`,
    description: `Curated catalog of top verified ${category.name} tools on SaaSExpo.`,
    url: `${siteConfig.url}/categories/${category.slug}`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: toolList.length,
      itemListElement: toolList.map((tool, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: tool.title,
        url: `${siteConfig.url}/tools/${tool.slug}`
      }))
    }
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
        name: 'Categories',
        item: `${siteConfig.url}/categories`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: category.name,
        item: `${siteConfig.url}/categories/${category.slug}`
      }
    ]
  }

  return (
    <main className="min-h-screen text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Hero
        title={`Verified ${category.name} Software`}
        subtitle={`Explore verified software tools specifically curated for ${category.name.toLowerCase()} workflows.`}
        icon={Box}
      />
      <Container className="mx-auto py-12">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-6">
          <span>Found <strong className="text-slate-900">{toolList.length}</strong> listings in {category.name}</span>
        </div>

        {toolList.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {toolList.map((tool) => (
              <ToolCard key={tool.id} tool={tool} category={category} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl liquid-glass p-12 text-center text-slate-500">
            No tools listed under this category yet.
          </div>
        )}
      </Container>
    </main>
  )
}
