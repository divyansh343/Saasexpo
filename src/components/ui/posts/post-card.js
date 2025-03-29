import Image from 'next/image'
import Link from 'next/link'

export default function PostCard({ post }) {
  return (
    <div className="flex-none bg-white rounded-lg shadow-lg h-full">
      <div className="relative w-full aspect-video">
        <Link href={`/posts/${post.slug}`}>
          <Image
            src={post.mainImage}
            alt={post.title}
            fill
            className="object-cover rounded-t-lg"
          />
        </Link>
      </div>
      <div className="p-4 flex flex-col h-full">
        <Link href={`/posts/${post.slug}`}>
          <h3 className="line-clamp-3 text-lg font-semibold prose-h4 mb-2 h-[5rem]">
            {post.title}
          </h3>
        </Link>
        {/* <p className="text-gray-600 flex-grow line-clamp-3 mb-2">
            {post.description}
          </p>
          <div className="flex flex-wrap space-x-2">
            {post.tags?.map((tag, i) => (
              <span 
                key={i} 
                className="px-2 py-1 text-xs bg-gray-200 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div> */}
      </div>
    </div>
  )
}