import { notFound } from 'next/navigation'
import { Star, Flame, Check, ExternalLink, Calendar, ChevronRight, Verified, Minus, Plus, ThumbsUp, ArrowDownCircle, TagIcon, Grid, Bookmark, Layers, RefreshCw, Users, TrendingUp } from 'lucide-react'
import { supabase } from '@/utils/supabase/supabase'
import { Card, CardContent, CardFooter, CardHeader } from '@/shadcn/ui/card'
import { Badge } from '@/shadcn/ui/badge'
import RatingComponent from '@/components/tools/ratings'
import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/ui/containers'
import ToolCard from '@/components/tools/toolcard'
import siteConfig from '../../../../site-config'

export async function generateMetadata({ params }) {
  const { data: tool } = await supabase
    .from('tools')
    .select('*, categories(name)')
    .eq('slug', params.tool)
    .single()

  if (!tool) return {
    title: 'Page Not Found',
    description: 'The requested tool could not be found'
  }

  const pageTitle = `${tool.title} - ${tool.categories.name} Software | ${siteConfig.title}`
  const pageDescription = `${tool.short_description} ${tool.headline}`
  const canonicalUrl = `${siteConfig.url}/tools/${params.tool}`

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      ...siteConfig.keywords,
      ...tool.tags,
      tool.categories.name,
      // tool.tasks.name,
      `${tool.title} review`,
      `${tool.title} alternatives`
    ],
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
      images: [
        {
          url: tool.banner_url || siteConfig.defaultImage,
          width: 1200,
          height: 630,
          alt: `${tool.title} Screenshot`
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [tool.banner_url || siteConfig.defaultImage]
    },
    robots: {
      index: true,
      follow: true
    }
  }
}

export default async function ToolDetailPage({ params }) {
  const { data: tool, error } = await supabase
    .from('tools')
    .select('*, categories(name, slug), tasks(name, slug)')
    .eq('slug', params.tool)
    .single()

  // Get ratings count
  const { count: ratingsCount } = await supabase
    .from('ratings')
    .select('*', { count: 'exact' })
    .eq('tool_id', tool.id)

  // Get latest rating timestamp
  const { data: latestRating } = await supabase
    .from('ratings')
    .select('created_at')
    .eq('tool_id', tool.id)
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  // Get related tools based on same category
  const { data: relatedTools } = await supabase
    .from('tools')
    .select('*')
    .eq('category_id', tool.category_id)
    .neq('id', tool.id)
    .limit(3)

  if (error) {
    console.error('Error fetching tool:', error)
    notFound()
  }


  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.title,
    description: tool.short_description,
    image: tool.banner_url || siteConfig.defaultImage,
    applicationCategory: tool.categories.name,
    operatingSystem: 'Web, Windows, macOS, Linux',
    offers: {
      '@type': 'Offer',
      price: tool.pricing_type === 'Free' ? '0' : 'Varies',
      priceCurrency: 'USD'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: tool.stars,
      ratingCount: ratingsCount,
      bestRating: '5',
      worstRating: '1'
    },
    review: {
      '@type': 'Review',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: tool.stars,
        bestRating: '5'
      },
      author: {
        '@type': 'Organization',
        name: siteConfig.organizationName
      }
    },
    featureList: tool.features,
    brand: {
      '@type': 'Brand',
      name: tool.title
    },
    sameAs: tool.url
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteConfig.url
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: tool.categories.name,
        item: `${siteConfig.url}/categories/${tool.categories.slug}`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: tool.title,
        item: `${siteConfig.url}/tools/${tool.title}`
      }
    ]
  }

  return (
    <Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteConfig.schema.organization) }}
      />

      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-600 py-4">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href={`/categories/${tool.categories.slug}`} className="hover:text-blue-600">{tool.categories.name}</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900">{tool.title}</span>
      </nav>

      <article itemScope itemType="https://schema.org/SoftwareApplication">

        <div className="mx-auto py-5 md:py-10 text-gray-800 flex flex-col md:flex-row">
          <div className="w-full md:w-2/3 pr-0 md:pr-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
              <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                <div itemProp="image" className="w-16 h-16 bg-blue-100 rounded-lg p-2 flex items-center justify-center">
                  {tool.logo_url ? (
                    <Image src={tool.logo_url} alt={tool.title} width={64} height={64} className="" />
                  ) : (
                    <Image src='/images/9.png' alt={tool.title} width={64} height={64} className="" />
                  )}
                </div>
                <div>
                  <h1 itemProp="name" className="text-2xl font-semibold text-blue-900">{tool.title}   {tool.verified && (
                    <Badge variant="success" className="bg-blue-100 mx-1 rounded-md text-blue-800">
                      <Verified className="w-4 h-4 mr-1" /> Verified
                    </Badge>
                  )}</h1>
                  <p itemProp="description" className="text-blue-600 prose prose-md max-w-none hidden md:block">{tool.headline}</p>
                  <p className="text-blue-600 prose prose-md max-w-none md:hidden"> {tool.headline.length > 45 ? `${tool.description.substring(0, 45)}...` : tool.headline}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <a href={tool.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-300">
                  Visit Website <ExternalLink className="w-4 h-4 ml-2" />
                </a>
                <button className="p-2 bg-blue-100 rounded-md hover:bg-blue-200 transition-colors duration-300">
                  <Star className="w-5 h-5 text-yellow-500" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 items-center mb-6">
              <Link href={`/categories/${tool.categories.slug}`} className="bg-blue-100 text-blue-800 hover:bg-blue-200 transition-colors duration-300 rounded-full px-4 py-2 text-sm font-medium">
                {tool.categories.name}
              </Link>
              <Link href={`/tasks/${tool.tasks.slug}`} className="bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors duration-300 rounded-full px-4 py-2 text-sm font-medium">
                {tool.tasks.name}
              </Link>
              <div className="flex items-center bg-blue-50 rounded-full px-4 py-2">
                <Star className="w-5 h-5 text-yellow-500 mr-1" />
                <span className="text-blue-700">{tool.stars}</span>
                <span className="text-sm text-gray-500 ml-1">({ratingsCount} ratings)</span>
                <div itemProp="aggregateRating" itemScope itemType="https://schema.org/AggregateRating">
                  <meta itemProp="ratingValue" content={tool.stars} />
                  <meta itemProp="ratingCount" content={ratingsCount} />
                  <meta itemProp="bestRating" content="5" />
                  <meta itemProp="worstRating" content="1" />
                </div>
              </div>
              <div className="flex items-center bg-blue-50 rounded-full px-4 py-2">
                <Flame className="w-5 h-5 text-orange-500 mr-1" />
                <span className="text-blue-700">{tool.flames}</span>
              </div>
            </div>

            <Card className="bg-white shadow-sm mb-6">
              <CardContent className="p-6">
                <p className="mb-2 text-blue-900 prose prose-md max-w-none">{tool.short_description}</p>
                {tool.banner_url ? (
                  <Image src={tool.banner_url} alt={`${tool.title} banner`} width={800} height={400} className="w-full  object-cover rounded-lg mb-4 my-5" />
                ) : (
                  <div className="w-full h-48 bg-blue-50 rounded-lg flex items-center justify-center text-6xl mb-4">🦉</div>
                )}
                <p className="my-6 prose prose-md max-w-none">{tool.description}</p>

                <h3 className="font-semibold mb-4 ">Key Features:</h3>
                <div itemProp="featureList" className="grid grid-cols-1 gap-6 mb-8">
                  {tool.features.map((feature, index) => (
                    <div
                      key={index}
                      className="group relative bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
                    >
                      <div className="absolute top-4 left-4 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-semibold">{index + 1}</span>
                      </div>

                      <div className="p-6 pl-16">
                        <p className="text-gray-700 font-medium">
                          {feature}
                        </p>

                        {/* Decorative Elements */}
                        <div className="absolute bottom-0 right-0 w-16 h-16 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                          <div className="absolute bottom-0 right-0 w-full h-full bg-blue-500 rounded-tl-full" />
                        </div>

                        <div className="absolute top-4 right-4">
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-6 py-8">
                  {/* Pros Section */}
                  <div className="flex-1 relative">
                    {/* <div className="absolute -top-3 -left-3 w-full h-full bg-gradient-to-br from-blue-100 to-cyan-50 rounded-xl" /> */}
                    <div className="relative bg-white rounded-xl shadow-sm p-4 md:p-6 border border-blue-200">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="bg-blue-100 p-2 rounded-lg">
                          <ThumbsUp className="w-5 h-5 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800">Advantages</h3>
                      </div>

                      <ul className="space-y-4">
                        {tool.pros.map((pro, index) => (
                          <li
                            key={index}
                            className="group flex items-start gap-3 p-4 rounded-lg bg-gradient-to-r from-blue-50/50 to-transparent border border-blue-100/50 hover:bg-blue-50/80 hover:border-blue-200/50 transition-all duration-300"
                          >
                            <div className="mt-1 flex-shrink-0">
                              <Plus className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
                            </div>
                            <span className="text-gray-700">{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Cons Section */}
                  <div className="flex-1 relative">

                    <div className="relative bg-white rounded-xl shadow-sm p-4 border border-slate-200">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="bg-slate-100 p-2 rounded-lg">
                          <ArrowDownCircle className="w-5 h-5 text-slate-600" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800">Limitations</h3>
                      </div>

                      <ul className="space-y-4">
                        {tool.cons.map((con, index) => (
                          <li
                            key={index}
                            className="group flex items-start gap-3 p-4 rounded-lg bg-gradient-to-r from-slate-50/50 to-transparent border border-slate-100/50 hover:bg-slate-50/80 hover:border-slate-200/50 transition-all duration-300"
                          >
                            <div className="mt-1 flex-shrink-0">
                              <Minus className="w-4 h-4 text-slate-600 group-hover:scale-110 transition-transform duration-300" />
                            </div>
                            <span className="text-gray-700">{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>


          </div>

          <div className="w-full md:w-1/3 mt-8 md:mt-0 space-y-4">
            <div itemProp="applicationCategory" content={tool.categories.name} />
            <div itemProp="operatingSystem" content="Web, Windows, macOS, Linux" />
            <Card className="group bg-white relative overflow-hidden">
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-50 to-transparent transform rotate-45 -translate-y-10 translate-x-10" />

              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-xl text-gray-900 ">
                    {tool.title}
                  </h3>
                  {tool.verified && (
                    <div className="flex items-center bg-emerald-50 px-3 py-1 rounded-full">
                      <Verified className="w-4 h-4 text-emerald-500 mr-1" />
                      <span className="text-sm text-emerald-600 font-medium">Verified</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  {/* Primary Task */}
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors duration-300">
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-gray-500" />
                      <span className="font-medium text-gray-700">Primary Task</span>
                    </div>
                    <Link
                      href={`/tasks/${tool.tasks.slug}`}
                      className="text-gray-600 hover:text-blue-600 transition-colors duration-300 flex items-center gap-1"
                    >
                      {tool.tasks.name}
                      {/* <ExternalLink className="w-3 h-3" /> */}
                    </Link>
                  </div>

                  {/* Pricing */}
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Bookmark className="w-4 h-4 text-gray-500" />
                      <span className="font-medium text-gray-700">Pricing</span>
                    </div>
                    <Badge variant="secondary" className="bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors duration-300">
                      {tool.pricing_type}
                    </Badge>
                  </div>

                  {/* Category */}
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors duration-300">
                    <div className="flex items-center gap-2">
                      <Grid className="w-4 h-4 text-gray-500" />
                      <span className="font-medium text-gray-700">Category</span>
                    </div>
                    <Link
                      href={`/categories/${tool.categories.slug}`}
                      className="text-gray-600 hover:text-blue-600 transition-colors duration-300 flex items-center gap-1"
                    >
                      {tool.categories.name}
                      {/* <ExternalLink className="w-3 h-3" /> */}
                    </Link>
                  </div>

                  {/* Website Link */}
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors duration-300">
                    <div className="flex items-center gap-2">
                      <ExternalLink className="w-4 h-4 text-gray-500" />
                      <span className="font-medium text-gray-700">Website</span>
                    </div>
                    <Link
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700 transition-colors duration-300 flex items-center gap-1 max-w-[200px] truncate"
                    >
                      {new URL(tool.url).hostname}
                      {/* <ExternalLink className="w-3 h-3 flex-shrink-0" /> */}
                    </Link>
                  </div>

                  {/* Tags */}
                  <div className="space-y-2 pt-4">
                    <div className="flex items-center gap-2">
                      <TagIcon className="w-4 h-4 text-gray-500" />
                      <span className="font-medium text-gray-700">Tags</span>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {tool.tags.map((tag, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="bg-gray-50 hover:bg-blue-50 text-gray-600 rounded-none hover:text-blue-600 transition-colors duration-300 cursor-pointer"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="w-full max-w-md border">
              <CardHeader className="space-y-4">
                <div className="flex justify-between items-center">
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700 hover:bg-purple-200">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    Trending Category
                  </Badge>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Users className="w-5 h-5" />
                    <span className="text-sm">
                      {ratingsCount > 0 ? (
                        <>
                          <span className="font-medium">{ratingsCount}</span> people have rated this tool
                          {latestRating && (
                            <p className="text-xs text-gray-500 mt-1">
                              Last rated {new Date(latestRating.created_at).toLocaleDateString()}
                            </p>
                          )}
                        </>
                      ) : (
                        <span className="text-gray-500">No ratings yet. Be the first to rate!</span>
                      )}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">
                      Added: {new Date(tool.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <RefreshCw className="w-4 h-4" />
                    <span className="text-sm">
                      Updated: {new Date(tool.updated_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </CardContent>

              <CardFooter>
                <div className="grid ">
                  <h3 className="font-semibold text-gray-900 mb-4">Rate this tool</h3>
                  <RatingComponent toolId={tool.id} />
                </div>
              </CardFooter>
            </Card>

          </div>

        </div>
        {/* Related Tools Section */}
        <section aria-label="Related tools" className="my-8">
          <h3 className="text-xl font-semibold mb-4 text-blue-900">Related Tools</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {relatedTools?.map((relatedTool) => (
              <ToolCard key={relatedTool.id} tool={relatedTool} />
            ))}
          </div>
        </section>
      </article>
    </Container>
  )
}