import { Container } from '@/components/ui/containers'
import PageFooter from '@/components/ui/home/cta'
import HomeToolExplorer from '@/components/ui/home/home-tool-explorer'
import { TestimonialSection } from '@/components/ui/home/testimonials'
import { supabase } from '@/utils/supabase/supabase'
import { cache } from 'react'
import siteConfig from '../../site-config'

export const metadata = {
  title: siteConfig.title,
  description: siteConfig.tagline,
  alternates: {
    canonical: siteConfig.url,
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
        alt: `${siteConfig.organizationName} - Verified Software & AI Directory`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.tagline,
    creator: '@saasexpo',
    images: [`${siteConfig.url}/opengraph-image`],
  },
}

// Constants
const TOOLS_PER_PAGE = 36

// Cache data fetching functions
const getCachedCategories = cache(async () => {
  const { data } = await supabase.from('categories').select('id, name, slug').order('name')
  return data || []
})

const getCachedTasks = cache(async () => {
  const { data } = await supabase.from('tasks').select('id, name, slug')
  return data || []
})

const getCachedTools = cache(async (page = 1) => {
  const from = (page - 1) * TOOLS_PER_PAGE
  const to = from + TOOLS_PER_PAGE - 1

  const { data } = await supabase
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
      updated_at,
      categories(name, slug)
    `)
    .order('created_at', { ascending: false })
    .range(from, to)

  return data || []
})

export default async function Home({ searchParams }) {
  const resolvedSearchParams = await searchParams
  const currentPage = Number(resolvedSearchParams?.page) || 1

  const categories = await getCachedCategories()
  const tools = await getCachedTools(currentPage)

  // Get total count for pagination
  const { count: totalTools } = await supabase
    .from('tools')
    .select('*', { count: 'exact', head: true })

  const totalPages = Math.ceil((totalTools || 0) / TOOLS_PER_PAGE)

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${siteConfig.url}/#top-tools`,
    name: 'Top Curated Software & AI Tools on SaaSExpo',
    description: 'Explore the premier verified software catalog powered by SaaSExpo.',
    numberOfItems: (tools || []).length,
    itemListElement: (tools || []).map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: tool.title,
      url: `${siteConfig.url}/tools/${tool.slug}`,
      image: tool.banner_url || `${siteConfig.url}/images/fallback-tool-banner.png`,
      description: tool.short_description || tool.headline || ''
    }))
  }

  return (
    <main id="content" className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      {/* Full-width Hero, Matchmaker & Tool Grid */}
      <HomeToolExplorer initialTools={tools} categories={categories} />

      <Container>
        {/* Load More Button */}
        {currentPage < totalPages && (
          <div className="mb-12 flex justify-center">
            <form>
              <input type="hidden" name="page" value={currentPage + 1} />
              <button
                type="submit"
                aria-label={`Load next page of software tools, page ${currentPage + 1} of ${totalPages}`}
                className="px-8 py-3 bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-xs sm:text-sm rounded-full shadow-[0_4px_16px_rgba(0,113,227,0.3)] transition-all hover:scale-105 cursor-pointer"
              >
                Load Next Page ({currentPage} of {totalPages})
              </button>
            </form>
          </div>
        )}

        {/* Member Testimonials */}
        <TestimonialSection />

        {/* Page Footer CTA */}
        <PageFooter tools={tools} />
      </Container>
    </main>
  )
}

// Revalidate data every 12 hours
export const revalidate = 43200
