import { client } from '@/utils/sanity/sanity'
import PostCard from '@/components/ui/posts/post-card'
import Link from 'next/link'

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
    <div className="max-w-5xl mx-auto p-6">
      <nav className="flex mb-6 text-sm text-gray-600">
        <Link href="/" className="hover:text-gray-900">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">Posts</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  )
}

export default Page