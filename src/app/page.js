import { Container } from '@/components/ui/containers'
import PageFooter from '@/components/ui/home/cta'
import HomeToolExplorer from '@/components/ui/home/home-tool-explorer'
import { TestimonialSection } from '@/components/ui/home/testimonials'
import { supabase } from '@/utils/supabase/supabase'
import { cache } from 'react'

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
  const currentPage = Number(searchParams?.page) || 1

  const categories = await getCachedCategories()
  const tools = await getCachedTools(currentPage)

  // Get total count for pagination
  const { count: totalTools } = await supabase
    .from('tools')
    .select('*', { count: 'exact', head: true })

  const totalPages = Math.ceil((totalTools || 0) / TOOLS_PER_PAGE)

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      {/* Full-width Hero, Matchmaker & Tool Grid */}
      <HomeToolExplorer initialTools={tools} categories={categories} />

      <Container>
        {/* Load More Button */}
        {currentPage < totalPages && (
          <div className="mb-10 flex justify-center">
            <form>
              <input type="hidden" name="page" value={currentPage + 1} />
              <button
                type="submit"
                className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-2xl shadow-xl shadow-indigo-600/20 transition-all hover:scale-105 cursor-pointer"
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
    </div>
  )
}

// Revalidate data every 12 hours
export const revalidate = 43200