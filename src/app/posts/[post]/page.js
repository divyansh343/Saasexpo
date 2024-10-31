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
    <article className="max-w-5xl mx-auto px-4 py-12  min-h-screen">
      <nav className="flex mb-8 text-sm text-blue-600">
        <Link href="/" className="hover:text-blue-800 transition-colors">Home</Link>
        <span className="mx-2 text-blue-300">/</span>
        <Link href="/posts" className="hover:text-blue-800 transition-colors">Posts</Link>
        <span className="mx-2 text-blue-300">/</span>
        <span className="text-blue-900">{post.title}</span>
      </nav>

      <h1 className="text-3xl md:text-5xl font-bold mb-6 text-[#2563eb] leading-tight">{post.title}</h1>

      <div className="flex flex-wrap items-center gap-6 text-[#2563eb] mb-10">
        {post.author && (
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
            </svg>
            <span>{post.author.name}</span>
          </div>
        )}
        {post.publishedAt && (
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" />
            </svg>
            <span>{formatDate(post.publishedAt)}</span>
          </div>
        )}
        {post.categories && post.categories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.categories.map((category) => (
              <span
                key={category.slug}
                className="bg-blue-100 text-[#2563eb] px-4 py-1.5 rounded-full text-sm font-medium shadow-sm hover:bg-blue-200 transition-colors"
              >
                {category.title}
              </span>
            ))}
          </div>
        )}
      </div>

      {post.mainImage && (
        <div className="w-full mb-12">
          <Image
            src={post.mainImage}
            alt={post.title}
            layout="responsive"
            width={900}
            height={500}
            className="rounded-xl shadow-lg"
            priority
          />
        </div>
      )}

      {post.tools && post.tools.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-12 bg-blue-50 p-6 rounded-lg">
          {post.tools.map((tool) => (
            <span
              key={tool.toolSlug}
              className="bg-white text-[#2563eb] px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition-shadow flex items-center"
            >
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
              </svg>
              {tool.toolSlug}
              {tool.descriptionText && (
                <span className="ml-2 text-sm text-[#2563eb]">{tool.descriptionText}</span>
              )}
            </span>
          ))}
        </div>
      )}

      <div className="prose prose-md max-w-none text-md text-gray-800 prose-headings:text-[#2563eb] prose-a:text-[#2563eb] prose-strong:text-[#2563eb]">
        <PortableText components={ptComponents} value={post.body} />
      </div>
    </article>
  )
}

export default Page