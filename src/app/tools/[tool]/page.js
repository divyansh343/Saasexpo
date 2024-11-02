'use client'

import { notFound } from 'next/navigation'
import { Star, Flame, Check, MessageSquare, ExternalLink, Calendar, Clock, CheckCircle2, ChevronRight } from 'lucide-react'
import { supabase } from '@/utils/supabase/supabase'
import { Card, CardContent } from '@/shadcn/ui/card'
import { Badge } from '@/shadcn/ui/badge'
import RatingComponent from '@/components/tools/ratings'
import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/ui/containers'
import ToolCard from '@/components/tools/toolcard'
import { useState, useEffect } from 'react'

export default function ToolDetailPage({ params }) {
  const [isFlameLoading, setIsFlameLoading] = useState(false)
  const [hasFlamed, setHasFlamed] = useState(false)
  const [tool, setTool] = useState(null)
  const [flameCount, setFlameCount] = useState(0)
  const [ratingsCount, setRatingsCount] = useState(0)
  const [latestRating, setLatestRating] = useState(null)
  const [relatedTools, setRelatedTools] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const { data: toolData, error } = await supabase
        .from('tools')
        .select('*, categories(name, slug), tasks(name, slug)')
        .eq('slug', params.tool)
        .single()

      if (error) {
        console.error('Error fetching tool:', error)
        notFound()
        return
      }

      setTool(toolData)
      setFlameCount(toolData.flames)

      const { count } = await supabase
        .from('ratings')
        .select('*', { count: 'exact' })
        .eq('tool_id', toolData.id)

      setRatingsCount(count)

      const { data: latestRatingData } = await supabase
        .from('ratings')
        .select('created_at')
        .eq('tool_id', toolData.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .single()

      setLatestRating(latestRatingData)

      const { data: relatedToolsData } = await supabase
        .from('tools')
        .select('*')
        .eq('category_id', toolData.category_id)
        .neq('id', toolData.id)
        .limit(3)

      setRelatedTools(relatedToolsData)
    }

    fetchData()
  }, [params.tool])

  // useEffect(() => {
  //   if (tool) {
  //     setHasFlamed(checkIfUserHasFlamed())
  //   }
  // }, [tool])

  // const checkIfUserHasFlamed = () => {
  //   const flamedTools = JSON.parse(localStorage.getItem('flamedTools') || '[]')
  //   return flamedTools.includes(tool?.id)
  // }

  // const saveFlameToLocalStorage = () => {
  //   const flamedTools = JSON.parse(localStorage.getItem('flamedTools') || '[]')
  //   localStorage.setItem('flamedTools', JSON.stringify([...flamedTools, tool.id]))
  // }

  // const handleFlame = async () => {
  //   if (hasFlamed || checkIfUserHasFlamed()) return

  //   setIsFlameLoading(true)
  //   try {
  //     const { error } = await supabase
  //       .from('tools')
  //       .update({ flames: flameCount + 1 })
  //       .eq('id', tool.id)

  //     if (error) throw error

  //     setFlameCount(prev => prev + 1)
  //     setHasFlamed(true)
  //     saveFlameToLocalStorage()
  //     toast.success('Thanks for your vote!')

  //   } catch (error) {
  //     console.error('Error updating flames:', error)
  //     toast.error('Failed to update vote')
  //   } finally {
  //     setIsFlameLoading(false)
  //   }
  // }

  if (!tool) return null

  return (
    <Container>
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-600 py-4">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href={`/categories/${tool.categories.slug}`} className="hover:text-blue-600">{tool.categories.name}</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900">{tool.title}</span>
      </nav>

      <div className="mx-auto py-5 md:py-10 text-gray-800 flex flex-col md:flex-row">
        <div className="w-full md:w-2/3 pr-0 md:pr-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden">
                {tool.logo_url5 ? (
                  <Image src={tool.logo_url} alt={tool.title} width={64} height={64} className="object-cover" />
                ) : (
                  <span className="text-3xl">🦉</span>
                )}
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-blue-900">{tool.title}   {tool.verified && (
                  <Badge variant="success" className="bg-blue-100 mx-1 text-blue-800">
                    <Check className="w-4 h-4 mr-1" /> Verified
                  </Badge>
                )}</h1>
                <p className="text-gray-600 prose prose-base max-w-none prose-headings:text-gray-900 prose-a:text-gray-600 prose-strong:text-gray-900">{tool.headline}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Link href={tool.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-300">
                Visit Website <ExternalLink className="w-4 h-4 ml-2" />
              </Link>
              <button className="p-2 bg-blue-100 rounded-md hover:bg-blue-200 transition-colors duration-300">
                <MessageSquare className="w-5 h-5 text-blue-600" />
              </button>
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
            </div>
            <div className="flex items-center bg-blue-50 rounded-full px-4 py-2">
              <button
                // onClick={handleFlame}
                // disabled={isFlameLoading || hasFlamed}
                className={`flex items-center ${hasFlamed ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'} transition-all`}
              >
                <Flame className="w-5 h-5 text-orange-500 mr-1" />
                <span className="text-blue-700">{flameCount}</span>
              </button>
            </div>
          </div>

          <Card className="bg-white shadow-sm mb-6">
            <CardContent className="p-6">
              <p className="font-medium mb-2 prose prose-base max-w-none text-gray-800 prose-headings:text-blue-900 prose-a:text-blue-600 prose-strong:text-blue-900">{tool.short_description}</p>
              {tool.banner_url5 ? (
                <Image src={tool.banner_url} alt={`${tool.title} banner`} width={800} height={400} className="w-full h-48 object-cover rounded-lg mb-4 my-5" />
              ) : (
                <div className="w-full h-48 bg-blue-50 rounded-lg flex items-center justify-center text-6xl mb-4">🦉</div>
              )}
              <h3 className="font-semibold mt-10 mb-4">Description:</h3>
              <p className="mb-8 prose prose-md max-w-none text-gray-800 prose-headings:text-blue-900 prose-a:text-blue-600 prose-strong:text-blue-900">{tool.description}</p>

              <h3 className="font-semibold mt-10 mb-4">Key Features:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {tool.features.map((feature, index) => (
                  <div key={index} className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <p className="prose prose-base max-w-none text-gray-800 prose-headings:text-blue-900 prose-a:text-blue-600 prose-strong:text-blue-900">{feature}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col space-y-4 py-6">
                <div className="w-full bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-semibold mb-4 text-xl text-blue-900">Pros</h3>
                  <ul className="space-y-3">
                    {tool.pros.map((pro, index) => (
                      <li key={index} className="flex items-start bg-white p-3 rounded-md shadow-sm">
                        <span className="mr-2">👍</span>
                        <span className="prose prose-base max-w-none text-gray-800 prose-headings:text-blue-900 prose-a:text-blue-600 prose-strong:text-blue-900">{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="w-full bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-semibold mb-4 text-xl text-blue-900">Cons</h3>
                  <ul className="space-y-3">
                    {tool.cons.map((con, index) => (
                      <li key={index} className="flex items-start bg-white p-3 rounded-md shadow-sm">
                        <span className="mr-2">👎</span>
                        <span className="prose prose-base max-w-none text-gray-800 prose-headings:text-blue-900 prose-a:text-blue-600 prose-strong:text-blue-900">{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>


        </div>

        <div className="w-full md:w-1/3 mt-8 md:mt-0 space-y-6">

          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-xl text-gray-900">{tool.title}</h3>
                {tool.verified && (
                  <div className="flex items-center">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-1" />
                    <span className="text-sm text-gray-600">Verified</span>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                  <span className="font-medium text-gray-700">Primary Task</span>
                  <span className="text-gray-600">{tool.tasks.name}</span>
                </div>

                <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                  <span className="font-medium text-gray-700">Pricing</span>
                  <Badge variant="secondary" className="bg-gray-100 uppercase rounded-none text-gray-700">
                    {tool.pricing_type}
                  </Badge>
                </div>

                <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                  <span className="font-medium text-gray-700">Category</span>
                  <span className="text-gray-600">{tool.categories.name}</span>
                </div>

                <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                  <span className="font-medium text-gray-700">Visit Site</span>
                  <Link href={tool.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 flex items-center">
                    {/* <ExternalLink className="w-4 h-4 ml-1" /> */}
                    {tool.url}
                  </Link>
                </div>

                <div>
                  <span className="font-medium text-gray-700 block mb-2">Tags</span>
                  <div className="flex flex-wrap gap-2">
                    {tool.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="bg-gray-100 text-gray-600 rounded-none px-3 py-1">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Popularity</h3>
                <div className="flex items-center">
                  <Flame className="w-5 h-5 text-orange-500 mr-1" />
                  <span className="text-sm text-gray-600">Trending</span>
                </div>
              </div>

              <div className="flex items-center justify-start mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-6 h-6 ${i < tool.stars ? 'fill-yellow-400 stroke-yellow-400' : 'stroke-gray-300'}`} />
                  ))}
                </div>
              </div>

              <div className="text-start mb-4">
                {ratingsCount > 0 ? (
                  <>
                    <span className="text-sm text-gray-600">{ratingsCount} people have rated this tool</span>
                    {latestRating && (
                      <p className="text-xs text-gray-500">Last rated {new Date(latestRating.created_at).toLocaleDateString()}</p>
                    )}
                  </>
                ) : (
                  <span className="text-sm text-gray-600">No ratings yet. Be the first to rate!</span>
                )}
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <Calendar className="w-4 h-4 mr-1" />
                <span>Added: {new Date(tool.created_at).toLocaleDateString()}</span>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600">
                <Clock className="w-4 h-4 mr-1" />
                <span>Updated: {new Date(tool.updated_at).toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>

          <div className="bg-white shadow-sm rounded-lg p-6 hover:shadow-md transition-shadow duration-300">
            <h3 className="font-semibold text-gray-900 mb-4">Rate this tool</h3>
            <RatingComponent toolId={tool.id} />
          </div>
        </div>

      </div>
      {/* Related Tools Section */}
      <div className="my-8">
        <h3 className="text-xl font-semibold mb-4 text-blue-900">Related Tools</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {relatedTools?.map((relatedTool) => (
            <ToolCard key={relatedTool.id} tool={relatedTool} />
          ))}
        </div>
      </div>
    </Container>
  )
}