import { client } from '@/utils/sanity/sanity'
import PostCard from '@/components/ui/posts/post-card'
import Link from 'next/link'
import Hero from '@/components/ui/home/hero'
import { Podcast } from 'lucide-react'
import { Metadata } from 'next'
import siteConfig from '../../../site-config'

// Reusable query for both metadata and page component
const POSTS_QUERY = `*[_type == "post"] {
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

export async function generateMetadata() {
  const posts = await client.fetch(POSTS_QUERY)
  
  // Extract unique categories for keywords
  const categories = posts.flatMap(post => 
    post.categories.map((cat) => cat.title)
  )
  const uniqueCategories = [...new Set(categories)]

  // Combine with static keywords
  const keywords = [
    'SaaS Expo',
    'Software as a Service',
    'SaaS Reviews',
    'Cloud Software',
    'Business Software',
    'SaaS Comparisons',
    ...uniqueCategories
  ]

  return {
    title: 'SaaS Expo Blog | Expert Software Reviews & Industry Insights',
    description: 'Discover in-depth SaaS product reviews, industry trends, and expert insights at SaaS Expo Blog. Your ultimate guide to navigating the cloud software landscape.',
    keywords: keywords.join(', '),
    alternates: {
      canonical: `${siteConfig.baseUrl}/posts`,
    },
    openGraph: {
      title: 'SaaS Expo Blog | Expert Software Reviews & Industry Insights',
      description: 'Discover in-depth SaaS product reviews, industry trends, and expert insights at SaaS Expo Blog. Your ultimate guide to navigating the cloud software landscape.',
      url: `${siteConfig.baseUrl}/posts`,
      siteName: 'SaaS Expo',
      images: [
        {
          url: 'https://yourdomain.com/images/og-blog-image.jpg',
          width: 1200,
          height: 630,
          alt: 'SaaS Expo Blog Cover',
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'SaaS Expo Blog | Expert Software Reviews & Industry Insights',
      description: 'Discover in-depth SaaS product reviews, industry trends, and expert insights at SaaS Expo Blog. Your ultimate guide to navigating the cloud software landscape.',
      images: ['https://yourdomain.com/images/twitter-blog-image.jpg'],
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

async function Page() {
  const posts = await client.fetch(POSTS_QUERY)

  return (
    <>
      <Hero
        title="Explore Our Community Posts"
        subtitle="Dive into insightful articles, guides, and software reviews"
        icon={Podcast}
      />
      <main className="max-w-6xl mx-auto p-6">
        <h1 className="sr-only">SaaS Expo Blog - Software Reviews and Industry Insights</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </main>
    </>
  )
}

export default Page