import { notFound } from 'next/navigation'
import {
  Star,
  Flame,
  ExternalLink,
  Calendar,
  ChevronRight,
  Verified,
  Minus,
  Plus,
  ThumbsUp,
  ArrowDownCircle,
  TagIcon,
  Grid,
  Bookmark,
  Layers,
  RefreshCw,
  Users,
  Sparkles,
  ShieldCheck
} from 'lucide-react'
import { supabase } from '@/utils/supabase/supabase'
import { Card, CardContent, CardHeader } from '@/shadcn/ui/card'
import { Badge } from '@/shadcn/ui/badge'
import RatingComponent from '@/components/tools/ratings'
import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/ui/containers'
import ToolCard from '@/components/tools/toolcard'
import siteConfig from '../../../../site-config'

export async function generateMetadata({ params }) {
  const resolvedParams = await params
  const toolSlug = resolvedParams?.tool

  if (!toolSlug) {
    return {
      title: 'Page Not Found',
      description: 'The requested tool could not be found'
    }
  }

  const { data: tool } = await supabase
    .from('tools')
    .select('*, categories(name)')
    .eq('slug', toolSlug)
    .single()

  if (!tool) {
    return {
      title: 'Page Not Found',
      description: 'The requested tool could not be found'
    }
  }

  const categoryName = tool.categories?.name || 'SaaS'
  const pageTitle = `${tool.title} - ${categoryName} Software | ${siteConfig.title}`
  const pageDescription = `${tool.short_description || ''} ${tool.headline || ''}`
  const canonicalUrl = `${siteConfig.url}/tools/${toolSlug}`

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      ...siteConfig.keywords,
      ...(tool.tags || []),
      categoryName,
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
  const resolvedParams = await params
  const toolSlug = resolvedParams?.tool

  if (!toolSlug) {
    notFound()
  }

  const { data: tool, error } = await supabase
    .from('tools')
    .select('*, categories(name, slug), tasks(name, slug)')
    .eq('slug', toolSlug)
    .single()

  if (error || !tool) {
    console.error('Error fetching tool:', error)
    notFound()
  }

  // Safe hostname parsing
  let toolHostname = ''
  try {
    if (tool.url) {
      toolHostname = new URL(tool.url.startsWith('http') ? tool.url : `https://${tool.url}`).hostname
    }
  } catch (e) {
    toolHostname = tool.url || ''
  }

  // Get ratings count safely
  const { count: ratingsCount } = await supabase
    .from('ratings')
    .select('*', { count: 'exact', head: true })
    .eq('tool_id', tool.id)

  // Get latest rating timestamp without single() to prevent PGRST116 errors on 0 ratings
  const { data: latestRatingList } = await supabase
    .from('ratings')
    .select('created_at')
    .eq('tool_id', tool.id)
    .order('created_at', { ascending: false })
    .limit(1)

  const latestRating = latestRatingList && latestRatingList.length > 0 ? latestRatingList[0] : null

  // Get related tools based on same category
  const { data: relatedTools } = await supabase
    .from('tools')
    .select('*, categories(name, slug)')
    .eq('category_id', tool.category_id)
    .neq('id', tool.id)
    .limit(3)

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.title,
    description: tool.short_description || tool.description || '',
    image: tool.banner_url || siteConfig.defaultImage,
    applicationCategory: tool.categories?.name || 'Software',
    operatingSystem: 'Web, Windows, macOS, Linux',
    offers: {
      '@type': 'Offer',
      price: tool.pricing_type === 'free' ? '0' : 'Varies',
      priceCurrency: 'USD'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: tool.stars || 5,
      ratingCount: ratingsCount || 1,
      bestRating: '5',
      worstRating: '1'
    },
    brand: {
      '@type': 'Brand',
      name: tool.title
    },
    sameAs: tool.url || ''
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
        name: tool.categories?.name || 'Categories',
        item: `${siteConfig.url}/categories/${tool.categories?.slug || ''}`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: tool.title,
        item: `${siteConfig.url}/tools/${tool.slug}`
      }
    ]
  }

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen py-6 sm:py-10">
      <Container>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />

        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-xs sm:text-sm text-slate-500 pb-6">
          <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          {tool.categories && (
            <>
              <Link href={`/categories/${tool.categories.slug}`} className="hover:text-indigo-600 transition-colors">
                {tool.categories.name}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </>
          )}
          <span className="text-slate-900 font-medium truncate">{tool.title}</span>
        </nav>

        <article itemScope itemType="https://schema.org/SoftwareApplication">
          {/* Top Tool Header Banner Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm mb-8 relative overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start sm:items-center gap-4">
                <div itemProp="image" className="w-16 h-16 sm:w-20 sm:h-20 bg-indigo-50 border border-indigo-100 rounded-2xl p-2 flex items-center justify-center flex-shrink-0 shadow-xs">
                  {tool.logo_url ? (
                    <Image src={tool.logo_url} alt={tool.title} width={64} height={64} className="object-contain max-h-full" />
                  ) : (
                    <Image src="/images/9.png" alt={tool.title} width={64} height={64} className="object-contain max-h-full" />
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 itemProp="name" className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                      {tool.title}
                    </h1>
                    {tool.verified && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                        <Verified className="w-3.5 h-3.5 text-emerald-600" /> Verified
                      </span>
                    )}
                  </div>
                  <p itemProp="description" className="text-sm sm:text-base text-slate-600 max-w-2xl">
                    {tool.headline || tool.short_description || tool.description}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              {tool.url && (
                <div className="flex items-center gap-3 pt-2 md:pt-0">
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-indigo-600/20 hover:scale-105 transition-all"
                  >
                    Visit Official Site <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>

            {/* Quick Meta Badges */}
            <div className="flex flex-wrap gap-2.5 items-center mt-6 pt-6 border-t border-slate-100">
              {tool.categories && (
                <Link
                  href={`/categories/${tool.categories.slug}`}
                  className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 text-indigo-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
                >
                  <Grid className="w-3.5 h-3.5 text-indigo-600" />
                  {tool.categories.name}
                </Link>
              )}

              {tool.tasks?.name && (
                <Link
                  href={`/tasks/${tool.tasks.slug}`}
                  className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-100 text-purple-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
                >
                  <Layers className="w-3.5 h-3.5 text-purple-600" />
                  {tool.tasks.name}
                </Link>
              )}

              <div className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>{tool.stars || 5.0}</span>
                <span className="text-amber-600 font-normal">({ratingsCount || 0} ratings)</span>
              </div>

              <div className="px-3 py-1.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-800 text-xs font-semibold flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
                <span>{tool.flames || 120} Flames</span>
              </div>

              <div className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold uppercase tracking-wider">
                {tool.pricing_type || 'Freemium'}
              </div>
            </div>
          </div>

          {/* Main Layout Grid */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Content Area */}
            <div className="w-full lg:w-2/3 space-y-8">
              <Card className="bg-white border-slate-200 shadow-sm rounded-3xl overflow-hidden">
                <CardContent className="p-6 sm:p-8 space-y-6">
                  {/* Short Overview */}
                  {tool.short_description && (
                    <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-indigo-950 text-sm sm:text-base leading-relaxed">
                      {tool.short_description}
                    </div>
                  )}

                  {/* Tool Banner / Screenshot */}
                  {tool.banner_url ? (
                    <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-200 shadow-xs">
                      <Image
                        src={tool.banner_url}
                        alt={`${tool.title} banner screenshot`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-56 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl border border-slate-200 flex items-center justify-center text-5xl">
                      🚀
                    </div>
                  )}

                  {/* Detailed Description */}
                  {tool.description && (
                    <div className="space-y-3 pt-2">
                      <h3 className="text-lg font-bold text-slate-900">About {tool.title}</h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                        {tool.description}
                      </p>
                    </div>
                  )}

                  {/* Key Features Section */}
                  {tool.features && Array.isArray(tool.features) && tool.features.length > 0 && (
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-indigo-600" /> Key Features & Capabilities
                      </h3>
                      <div itemProp="featureList" className="grid grid-cols-1 gap-3">
                        {tool.features.map((feature, index) => (
                          <div
                            key={index}
                            className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3.5 hover:border-indigo-200 transition-colors"
                          >
                            <div className="w-7 h-7 rounded-xl bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                              {index + 1}
                            </div>
                            <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                              {feature}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Pros & Cons Section */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-100">
                    {/* Pros Section */}
                    {tool.pros && Array.isArray(tool.pros) && tool.pros.length > 0 && (
                      <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200/80 space-y-4">
                        <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                          <ThumbsUp className="w-4 h-4 text-emerald-600" />
                          <span>Pros & Advantages</span>
                        </div>
                        <ul className="space-y-2.5">
                          {tool.pros.map((pro, index) => (
                            <li key={index} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                              <Plus className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                              <span>{pro}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Cons Section */}
                    {tool.cons && Array.isArray(tool.cons) && tool.cons.length > 0 && (
                      <div className="p-5 rounded-2xl bg-slate-100/60 border border-slate-200/80 space-y-4">
                        <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
                          <ArrowDownCircle className="w-4 h-4 text-slate-600" />
                          <span>Limitations</span>
                        </div>
                        <ul className="space-y-2.5">
                          {tool.cons.map((con, index) => (
                            <li key={index} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                              <Minus className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                              <span>{con}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Sidebar Area */}
            <div className="w-full lg:w-1/3 space-y-6">
              {/* Tool Quick Specifications */}
              <Card className="bg-white border-slate-200 shadow-sm rounded-3xl overflow-hidden">
                <CardHeader className="bg-slate-50/80 border-b border-slate-100 p-5">
                  <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-indigo-600" /> Specifications & Pricing
                  </h3>
                </CardHeader>
                <CardContent className="p-5 space-y-3.5 text-xs sm:text-sm">
                  <div className="flex items-center justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500 flex items-center gap-2">
                      <Bookmark className="w-4 h-4 text-slate-400" /> Pricing Model
                    </span>
                    <span className="font-bold text-slate-900 capitalize px-2.5 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">
                      {tool.pricing_type || 'Freemium'}
                    </span>
                  </div>

                  {tool.categories && (
                    <div className="flex items-center justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500 flex items-center gap-2">
                        <Grid className="w-4 h-4 text-slate-400" /> Category
                      </span>
                      <Link
                        href={`/categories/${tool.categories.slug}`}
                        className="font-semibold text-indigo-600 hover:underline truncate max-w-[150px]"
                      >
                        {tool.categories.name}
                      </Link>
                    </div>
                  )}

                  {tool.tasks?.name && (
                    <div className="flex items-center justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500 flex items-center gap-2">
                        <Layers className="w-4 h-4 text-slate-400" /> Primary Task
                      </span>
                      <Link
                        href={`/tasks/${tool.tasks.slug}`}
                        className="font-semibold text-purple-600 hover:underline truncate max-w-[150px]"
                      >
                        {tool.tasks.name}
                      </Link>
                    </div>
                  )}

                  {tool.url && (
                    <div className="flex items-center justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500 flex items-center gap-2">
                        <ExternalLink className="w-4 h-4 text-slate-400" /> Website Domain
                      </span>
                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-indigo-600 hover:underline truncate max-w-[150px]"
                      >
                        {toolHostname}
                      </a>
                    </div>
                  )}

                  {/* Tags Cloud */}
                  {tool.tags && Array.isArray(tool.tags) && tool.tags.length > 0 && (
                    <div className="pt-3 space-y-2">
                      <span className="text-slate-500 font-medium flex items-center gap-1.5">
                        <TagIcon className="w-3.5 h-3.5 text-slate-400" /> Tool Tags
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {tool.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-medium"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Community Rating & Feedback Card */}
              <Card className="bg-white border-slate-200 shadow-sm rounded-3xl overflow-hidden">
                <CardHeader className="bg-slate-50/80 border-b border-slate-100 p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> Community Rating
                    </h3>
                    <Badge variant="secondary" className="bg-amber-50 text-amber-700 border-amber-200">
                      {tool.stars || 5.0} / 5.0
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="p-5 space-y-4 text-xs sm:text-sm">
                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <Users className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-slate-900">
                        {ratingsCount > 0 ? `${ratingsCount} Community Ratings` : 'No ratings yet'}
                      </div>
                      {latestRating && latestRating.created_at && (
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          Last rated {new Date(latestRating.created_at).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
                    {tool.created_at && (
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-slate-400" /> Added to Index</span>
                        <span className="font-medium text-slate-700">{new Date(tool.created_at).toLocaleDateString()}</span>
                      </div>
                    )}
                    {tool.updated_at && (
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5"><RefreshCw className="w-3.5 h-3.5 text-slate-400" /> Last Verified</span>
                        <span className="font-medium text-slate-700">{new Date(tool.updated_at).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>

                  {/* Interactive Rating Component */}
                  <div className="pt-4 border-t border-slate-100">
                    <h4 className="font-bold text-slate-900 mb-3 text-xs uppercase tracking-wider">Leave a Rating</h4>
                    <RatingComponent toolId={tool.id} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Related Tools Section */}
          {relatedTools && relatedTools.length > 0 && (
            <section aria-label="Related tools" className="mt-14 pt-10 border-t border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    Related {tool.categories?.name || ''} Tools
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Explore similar software solutions and alternatives in this category.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedTools.map((relatedTool) => (
                  <ToolCard key={relatedTool.id} tool={relatedTool} category={relatedTool.categories} />
                ))}
              </div>
            </section>
          )}
        </article>
      </Container>
    </div>
  )
}