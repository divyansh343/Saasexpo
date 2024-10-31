import Sidebar from '@/components/layout/sidebar'
import ToolCard from '@/components/tools/toolcard'
import { Container } from '@/components/ui/containers'
import PostCard from '@/components/ui/posts/post-card'
import { client } from '@/utils/sanity/sanity'
import { supabase } from '@/utils/supabase/supabase'
import { FireExtinguisher, Folder, LucideLightbulb, ParkingSquare } from 'lucide-react'
import { unstable_noStore as noStore } from 'next/cache'

export default async function Home() {
  noStore()

  const { data: categories } = await supabase.from('categories').select('id, name')
  const { data: tasks } = await supabase.from('tasks').select('id, name')
  const { data: initialTools } = await supabase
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

  const query = `*[_type == "post"] {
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

  const posts = await client.fetch(query)

  return (
    <>
      <div className="bg-[#3b82f6] text-white px-4 py-12 md:py-16">
        <div className="max-w-6xl mx-auto grid justify-items-start">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Discover Top SaaS Solutions <LucideLightbulb size={35} className='inline-block' /></h1>
          <p className="text-lg opacity-90">
            Navigate through our curated list of SaaS platforms.
            <br />
            Find the perfect software for enhancing your business operations.
          </p>
        </div>
      </div>
      <Container>
        <div className="mx-auto py-10 text-gray-800">
          {/* <FilterSection 
          categories={categories} 
          tasks={tasks} 
          initialTools={initialTools}
        /> */}

          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-3/4 pr-0 md:pr-6">
              <div className="grid  lg:grid-cols-2 gap-4 md:gap-6">
                {initialTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </div>
            <div className="w-full md:w-1/4 mt-6 md:mt-0">
              <Sidebar />
            </div>
          </div>
          <hr className="my-8 border-gray-200" />
          <h2 className="text-2xl font-bold mb-6"> Featured Articles</h2>
          <div className="grid max-w-5xl grid-cols-1 md:grid-cols-2 my-10 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </Container>
    </>
  )
}