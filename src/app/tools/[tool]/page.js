import { notFound } from 'next/navigation'
import { Star, Flame, Check, MessageSquare, ExternalLink, Calendar, Clock } from 'lucide-react'
import { supabase } from '@/utils/supabase/supabase'
import { Card, CardContent } from '@/shadcn/ui/card'
import { Badge } from '@/shadcn/ui/badge'
import RatingComponent from '@/components/tools/ratings'
import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/ui/containers'

export default async function ToolDetailPage({ params }) {
  const { data: tool, error } = await supabase
    .from('tools')
    .select('*, categories(name, slug), tasks(name, slug)')
    .eq('slug', params.tool)
    .single()

  if (error) {
    console.error('Error fetching tool:', error)
    notFound()
  }

  return (
    <Container >
      <div className="mx-auto py-5 md:py-10 text-gray-800 flex flex-col md:flex-row">
        <div className="w-full md:w-2/3 pr-0 md:pr-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                {tool.logo_url5 ? (
                  <Image src={tool.logo_url} alt={tool.title} width={64} height={64} className="object-cover" />
                ) : (
                  <span className="text-3xl">🦉</span>
                )}
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">{tool.title}   {tool.verified && (
                  <Badge variant="success" className="bg-green-100 mx-1 text-green-800">
                    <Check className="w-4 h-4 mr-1" /> Verified
                  </Badge>
                )}</h1>
                <p className="text-gray-600">{tool.headline}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <a href={tool.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-300">
                Visit Website <ExternalLink className="w-4 h-4 ml-2" />
              </a>
              <button className="p-2 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors duration-300">
                <MessageSquare className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors duration-300">
                <Star className="w-5 h-5 text-yellow-500" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 items-center mb-6">
            <Link href={`/categories/${tool.categories.slug}`} className="bg-blue-100 text-blue-800 hover:bg-blue-200 transition-colors duration-300 rounded-md px-2 py-1">
              {tool.categories.name}
            </Link>
            <Link href={`/tasks/${tool.tasks.slug}`} className="text-gray-600 border-gray-300 hover:bg-gray-100 transition-colors duration-300 rounded-md px-2 py-1">
              {tool.tasks.name}
            </Link>
            <div className="flex items-center">
              <Star className="w-5 h-5 text-yellow-500 mr-1" />
              <span>{tool.stars}</span>
            </div>
            <div className="flex items-center">
              <Flame className="w-5 h-5 text-orange-500 mr-1" />
              <span>{tool.flames}</span>
            </div>

          </div>

          <Card className="bg-white shadow-sm mb-6">
            <CardContent className="p-6">
              {tool.banner_url5 ? (
                <Image src={tool.banner_url} alt={`${tool.title} banner`} width={800} height={400} className="w-full h-48 object-cover rounded-md mb-4" />
              ) : (
                <div className="w-full h-48 bg-gray-100 rounded-md flex items-center justify-center text-6xl mb-4">🦉</div>
              )}
              <p className="font-medium mb-2 text-gray-900">{tool.short_description}</p>
              <p className="mb-4 text-gray-700">{tool.description}</p>

              <h3 className="font-semibold mb-2 text-gray-900">Key Features:</h3>
              <ul className="list-disc pl-5 mb-4 text-gray-700">
                {tool.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>

              <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 py-6 rounded-lg">
                <div className="w-full md:w-1/2">
                  <h3 className="font-semibold mb-4 text-xl">Pros</h3>
                  <ul className="space-y-2">
                    {tool.pros.map((pro, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2">👍</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="w-full md:w-1/2">
                  <h3 className="font-semibold mb-4 text-xl">Cons</h3>
                  <ul className="space-y-2">
                    {tool.cons.map((con, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2">👎</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </CardContent>
          </Card>


        </div>

        <div className="w-full md:w-1/3 mt-8 md:mt-0">
          <Card className="bg-white shadow-sm mb-6">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2 text-gray-900">Primary Task</h3>
              <p className="text-gray-700 mb-4">{tool.tasks.name}</p>
              <div className="mb-4">
                <span className="font-medium text-gray-900">Pricing: </span>
                <span className="text-gray-700">{tool.pricing_type}</span>
              </div>
              <div className="mb-4">
                <span className="font-medium text-gray-900">Category: </span>
                <span className="text-gray-700">{tool.categories.name}</span>
              </div>
              <div className="mb-4">
                <span className="font-medium text-gray-900">Tags: </span>
                <div className="flex flex-wrap gap-2  mt-1">
                  {tool.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="bg-gray-100  inline-block text-gray-800">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2 text-gray-900">Additional Information</h3>
              <div className="flex items-center mb-2">
                <Calendar className="w-5 h-5 mr-2 text-gray-500" />
                <span className="text-sm text-gray-700">Created: {new Date(tool.created_at).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-2 text-gray-500" />
                <span className="text-sm text-gray-700">Updated: {new Date(tool.updated_at).toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>
          <div className="m-6">
            <h3 className="font-semibold mb-2 text-gray-900">Rate this tool:</h3>
            <RatingComponent toolId={tool.id} />
          </div>
        </div>

      </div>
    </Container>

  )
}