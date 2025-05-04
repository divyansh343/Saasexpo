import React from 'react'
import PostCard from '../posts/post-card'
import { AlertTriangle, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const PostsSection = ({ posts }) => {
  return (
    <div>
      <div className='grid justify-items-center'>
        <hr className="my-8 border-gray-200" />
        <h2 className="text-3xl prose font-bold mb-6">Featured Articles</h2>

      </div>
      <div className="w-full mx-auto p-4">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <div className="w-full md:w-[400px] rounded-xl overflow-hidden border">
            <div className="p-5">
              <h2 className="text-xl font-bold">#1 Featured post</h2>
              {/* <div className="mt-2 h-0.5 w-40 bg-gray-700"></div> */}
            </div>

            <div className="relative h-[200px] md:h-[250px] w-full">
              {/* <div className="absolute inset-0 opacity-30">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full border border-gray-700 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-full h-full bg-[url('/dots-pattern.svg')] bg-no-repeat bg-center"></div>
                    </div>
                  </div>
                </div>
              </div> */}
              <Link href={`/posts/${posts[0].slug}`}>
                <Image
                  src={posts[0].mainImage}
                  alt={posts[0].title}
                  fill
                  className="object-cover p-1 rounded-xl"
                />
              </Link>
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3">{posts[0].title}</h3>
              <p className="text-gray-400 mb-8">Where we discuss building a startup and our learnings.</p>
              <Link href="/posts" className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors">
                Read all posts <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Blog Posts */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6">

            {posts.slice(0, 4).map((post) => (
              <div key={post.slug} className="border border-gray-200 rounded-xl p-6 flex flex-col">
                <Link href={`/posts/${post.slug}`}>
                  <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                </Link>
                {/* <p className="text-gray-600 mb-4">Prompt writing for sales</p> */}
                <Link Link href={`/posts/${post.slug}`}>
                  <Image
                    src={post.mainImage}
                    alt={post.title}
                    width={400}
                    height={400}
                    className="object-cover rounded-lg h-20 w-36"
                  />
                </Link>
                <div className="flex items-center gap-2 mt-auto">
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">Best Practices</span>
                  <span className="text-gray-500 text-sm">•</span>
                  <span className="text-gray-500 text-sm">Jan 24, 2025</span>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div >
    </div >
  )
}

export default PostsSection