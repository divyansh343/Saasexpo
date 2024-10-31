import { formatDate } from '@/utils'
import Image from 'next/image'
import Link from 'next/link'

export default function PostCard({ post }) {
  return (
    <Link href={`/posts/${post.slug}`}>
      <article className="bg-blue-50 rounded-xl overflow-hidden hover:bg-blue-100 transition-all duration-300 border border-blue-100">
        {post.mainImage && (
          <div className="relative h-52 w-full">
            <Image
              src={post.mainImage}
              alt={post.title}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className="p-5">
          <h2 className="text-xl font-semibold text-[#2563eb] mb-3">{post.title}</h2>
          
          {/* <div className="flex items-center gap-3 text-blue-600 text-sm mb-4">
            {post.author && (
              <span>{post.author.name}</span>
            )}
            {post.publishedAt && (
              <span>•</span>
            )}
            {post.publishedAt && (
              <span>{formatDate(post.publishedAt)}</span>
            )}
          </div>
          
          {post.categories && post.categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {post.categories.map((category) => (
                <span
                  key={category.slug}
                  className="bg-blue-100 text-blue-600 px-3 py-0.5 rounded-full text-xs font-medium"
                >
                  {category.title}
                </span>
              ))}
            </div>
          )} */}
          
          {post.tools && post.tools.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.tools.map((tool) => (
                <span
                  key={tool.toolSlug}
                  className="bg-white text-blue-700 px-3 py-0.5 rounded-full text-xs font-medium border border-blue-200"
                >
                  {tool.toolSlug}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  )
}