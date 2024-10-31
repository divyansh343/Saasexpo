import { client } from '@/utils/sanity/sanity'
import PostCard from '@/components/ui/posts/post-card'
import Link from 'next/link'
import Hero from '@/components/ui/home/hero'
import { Podcast } from 'lucide-react'

async function Page() {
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
      <Hero
        title="Explore Our Community Posts"
        subtitle="Dive into insightful articles, guides, and software reviews"
        icon={Podcast}
      />
      <div className="max-w-5xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </>
  )
}

export default Page