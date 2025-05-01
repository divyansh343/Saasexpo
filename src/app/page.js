import ToolCard from '@/components/tools/toolcard'
import { Container } from '@/components/ui/containers'
import PageFooter from '@/components/ui/home/cta'
import CoachingGrid from '@/components/ui/home/grid'
import LandingHero from '@/components/ui/home/landing-hero'
import { TestimonialSection } from '@/components/ui/home/testimonials'
import PostCard from '@/components/ui/posts/post-card'
import { client } from '@/utils/sanity/sanity'
import { supabase } from '@/utils/supabase/supabase'
import { cache } from 'react'

// Constants
const TOOLS_PER_PAGE = 18

// Cache data fetching functions
const getCachedCategories = cache(async () => {
  return await supabase.from('categories').select('id, name')
})

const getCachedTasks = cache(async () => {
  return await supabase.from('tasks').select('id, name')
})

const getCachedTools = cache(async (page = 1) => {
  const from = (page - 1) * TOOLS_PER_PAGE
  const to = from + TOOLS_PER_PAGE - 1
  
  return await supabase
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
    .order('created_at', { ascending: false })
    .range(from, to)
})

const getCachedPosts = cache(async () => {
  const query = `*[_type == "post"] | order(publishedAt desc)[0...3] {
    title,
    pageTitle,
    metadescription,
    "slug": slug.current,
    "author": author->{name},
    "mainImage": mainImage.asset->url,
    "categories": categories[]->{ title, "slug": slug.current },
    publishedAt,
    body,
    postType,
    tools[] {
      "toolSlug": toolSlug.current,
      descriptionText
    }
  }`

  return await client.fetch(query)
})

export default async function Home({
  searchParams,
}) {
  const currentPage = Number(searchParams?.page) || 1
  
  const { data: categories } = await getCachedCategories()
  const { data: tasks } = await getCachedTasks()
  const { data: tools } = await getCachedTools(currentPage)
  const posts = await getCachedPosts()

  // Get total count for pagination
  const { count: totalTools } = await supabase
    .from('tools')
    .select('*', { count: 'exact', head: true })

  const totalPages = Math.ceil((totalTools || 0) / TOOLS_PER_PAGE)

  return (
    <>
      <LandingHero />
      <Container>
        <div className="mx-auto py-10 text-gray-800">
          <div className="flex flex-col md:flex-row">
            <div className="w-full pr-0 md:pr-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {tools?.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>

              {/* Load More Button */}
              {currentPage < totalPages && (
                <div className="mt-8 flex justify-center">
                  <form>
                    <input type="hidden" name="page" value={currentPage + 1} />
                    <button
                      type="submit"
                      className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Load More
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className='grid justify-items-center'>
          <hr className="my-8 border-gray-200" />
          <h2 className="text-3xl prose font-bold mb-6">Featured Articles</h2>
          <div className="grid max-w-6xl grid-cols-1 md:grid-cols-2 my-10 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>

        {/* <CoachingGrid /> */}
        <TestimonialSection />
        <PageFooter tools={tools} />
      </Container>
    </>
  )
}

// Optional: Revalidate data every hour
export const revalidate = 43000; // 12 hours