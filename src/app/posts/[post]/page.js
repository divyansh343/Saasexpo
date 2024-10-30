import { client } from '@/utils/sanity/sanity'
import { formatDate, ptComponents } from '@/utils'
import Image from 'next/image'
import { PortableText } from 'next-sanity'
import Link from 'next/link'

async function Page({ params }) {
  const query = `*[_type == "post" && slug.current == $slug][0] {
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

  const post = await client.fetch(query, { slug: params.post })

  if (!post) return <div>Post not found</div>

  return (
    <article className="max-w-4xl mx-auto p-6">
      <nav className="flex mb-6 text-sm text-gray-600">
        <Link href="/" className="hover:text-gray-900">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/posts" className="hover:text-gray-900">Posts</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{post.title}</span>
      </nav>

      {post.mainImage && (
        <div className="relative h-[400px] w-full mb-8">
          <Image
            src={post.mainImage}
            alt={post.title}
            fill
            className="object-cover rounded-lg"
          />
        </div>
      )}

      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>

      <div className="flex items-center gap-4 text-gray-600 mb-8">
        {post.author && <span>By {post.author.name}</span>}
        {post.publishedAt && <span>{formatDate(post.publishedAt)}</span>}
      </div>

      {post.categories && post.categories.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {post.categories.map((category) => (
            <span
              key={category.slug}
              className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
            >
              {category.title}
            </span>
          ))}
        </div>
      )}

      {post.tools && post.tools.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          {post.tools.map((tool) => (
            <span
              key={tool.toolSlug}
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full"
            >
              {tool.toolSlug}
              {tool.descriptionText && (
                <span className="ml-2 text-sm">{tool.descriptionText}</span>
              )}
            </span>
          ))}
        </div>
      )}

      <div className="prose max-w-none">
        {/* You'll need to add a PortableText component here to render the body */}
        <PortableText components={ptComponents} value={post.body} />
      </div>
    </article>
  )
}

export default Page