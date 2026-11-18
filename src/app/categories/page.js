import { ChevronRight, Folder, Sparkles } from "lucide-react"
import Link from "next/link"
import { supabase } from '@/utils/supabase/supabase'
import { Container } from '@/components/ui/containers'
import siteConfig from '../../../site-config'

export const metadata = {
  title: 'Explore All Software & AI Categories',
  description: 'Browse comprehensive software categories across AI, Developer Tools, Marketing, Productivity, and Enterprise SaaS. Audited and verified by SaaSExpo.',
  alternates: {
    canonical: `${siteConfig.url}/categories`
  },
  openGraph: {
    title: 'Explore All Software & AI Categories | SaaSExpo',
    description: 'Browse comprehensive software categories across AI, Developer Tools, Marketing, Productivity, and Enterprise SaaS.',
    url: `${siteConfig.url}/categories`,
    siteName: siteConfig.organizationName,
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: 'SaaSExpo Categories Directory',
        type: 'image/png'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Explore All Software & AI Categories | SaaSExpo',
    description: 'Browse comprehensive software categories across AI, Developer Tools, Marketing, Productivity, and Enterprise SaaS.',
    images: [`${siteConfig.url}/opengraph-image`]
  }
}

export default async function CategoriesPage() {
  const { data: categories, error } = await supabase
    .from('categories')
    .select('id, name, slug')
    .order('name')

  if (error) {
    console.error('Error fetching categories:', error)
  }

  const categoryList = categories || []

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
      }
    ]
  }

  const categoryCollectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteConfig.url}/categories#collection`,
    name: 'Browse Software & AI Categories',
    description: 'Complete directory taxonomy of verified SaaS and AI categories on SaaSExpo.',
    url: `${siteConfig.url}/categories`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: categoryList.length,
      itemListElement: categoryList.map((cat, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: cat.name,
        url: `${siteConfig.url}/categories/${cat.slug}`
      }))
    }
  }

  return (
    <main className="min-h-screen py-12 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(categoryCollectionSchema) }}
      />
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-100/80 border border-sky-200 text-sky-800 text-xs font-semibold shadow-xs">
            <Folder className="w-3.5 h-3.5 text-sky-600" />
            Software Directory Index v2.5
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Browse AI &amp; SaaS <span className="gradient-text-blue">Categories</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            Find targeted software solutions, AI generators, and productivity platforms organized by industry.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categoryList.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              aria-label={`Explore ${category.name} software and tools`}
              className="p-5 rounded-2xl liquid-glass hover:bg-white/90 border border-white/90 transition-all flex items-center justify-between group shadow-sm hover:shadow-lg hover:shadow-sky-500/10 hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-sky-600 group-hover:scale-110 transition-transform shadow-xs">
                  <Folder className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                    {category.name}
                  </h2>
                  <span className="text-[11px] text-slate-400">Explore Listings</span>
                </div>
              </div>

              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </Container>
    </main>
  )
}
