import Sidebar from '@/components/layout/sidebar'
import ToolCard from '@/components/tools/toolcard'
import WebsiteCard from '@/components/tools/website-card'
import { Container } from '@/components/ui/containers'
import PageFooter from '@/components/ui/home/cta'
import LandingHero from '@/components/ui/home/landing-hero'
import PostCard from '@/components/ui/posts/post-card'
import { client } from '@/utils/sanity/sanity'
import { supabase } from '@/utils/supabase/supabase'
import { cache } from 'react'

// Cache data fetching functions
const getCachedCategories = cache(async () => {
  return await supabase.from('categories').select('id, name')
})

const getCachedTasks = cache(async () => {
  return await supabase.from('tasks').select('id, name')
})

const getCachedTools = cache(async () => {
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

export default async function Home() {
  const { data: categories } = await getCachedCategories()
  const { data: tasks } = await getCachedTasks()
  const { data: initialTools } = await getCachedTools()
  const posts = await getCachedPosts()

  return (
    <>
      <LandingHero />
      <Container>
        <div className="mx-auto py-10 text-gray-800">
          <div className="flex flex-col md:flex-row">
            <div className="w-full pr-0 md:pr-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {initialTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                  // <WebsiteCard key={tool.id} tool={tool} />
                ))}
              </div>
            </div>
            {/* <div className="w-full md:w-1/4 mt-6 md:mt-0">
              <Sidebar />
            </div> */}
          </div>
        </div>

        <div className='grid justify-items-center'>
          <hr className="my-8 border-gray-200" />
          <h2 className="text-3xl prose font-bold mb-6">Featured Articles</h2>
          <div className="grid max-w-5xl grid-cols-1 md:grid-cols-2 my-10 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
        <PageFooter tools={initialTools} />
      </Container>
    </>
  )
}
// Optional: Revalidate data every hour
export const revalidate = 43000; // 12 hours