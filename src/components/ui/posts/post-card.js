import Image from 'next/image'
import Link from 'next/link'

export default function PostCard({ post }) {
  return (
    <Link href={`/posts/${post.slug}`}>
      <div className="flex-none bg-white rounded-lg shadow-lg h-full">
        <div className="relative w-full aspect-video">
          <Image
            src={post.mainImage}
            alt={post.title}
            fill
            className="object-cover rounded-t-lg"
          />
        </div>
        <div className="p-4 flex flex-col h-full">
          <h3 className="line-clamp-3 text-lg font-bold prose-h3 mb-2 h-[5rem]">
            {post.title}
          </h3>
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
    </Link>
  )
}