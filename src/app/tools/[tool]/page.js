import { notFound } from 'next/navigation'
import { Star, Flame, Check, MessageSquare, ExternalLink } from 'lucide-react'
import { supabase } from '@/utils/supabase/supabase'
import { Card, CardContent } from '@/shadcn/ui/card'
import { Badge } from '@/shadcn/ui/badge'
import RatingComponent from '@/components/tools/ratings'

export default async function ToolDetailPage({ params }) {
  const { data: tool, error } = await supabase
    .from('tools')
    .select('*, categories(name), tasks(name)')
    .eq('slug', params.tool)
    .single()

  if (error) {
    console.error('Error fetching tool:', error)
    notFound()
  }

  return (
    <div className="container mx-auto py-10 bg-white text-gray-800">
      <div className="flex flex-col lg:flex-row space-y-6 lg:space-y-0 lg:space-x-8">
        <div className="w-full lg:w-2/3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-3xl">🦉</div>
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">{tool.title}</h1>
                <p className="text-gray-600">{tool.headline}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <a href={tool.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-300">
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
            <Badge className="bg-blue-100 text-blue-800">{tool.categories.name}</Badge>
            <Badge variant="outline" className="text-gray-600 border-gray-300">{tool.tasks.name}</Badge>
            <div className="flex items-center">
              <Star className="w-5 h-5 text-yellow-500 mr-1" />
              <span>{tool.stars}</span>
            </div>
            <div className="flex items-center">
              <Flame className="w-5 h-5 text-orange-500 mr-1" />
              <span>{tool.flames}</span>
            </div>
            {tool.verified && (
              <Badge variant="success" className="bg-green-100 text-green-800">
                <Check className="w-4 h-4 mr-1" /> Verified
              </Badge>
            )}
          </div>

          <Card className="bg-white shadow-sm mb-6">
            <CardContent className="p-6">
              <div className="w-full h-48 bg-gray-100 rounded-md flex items-center justify-center text-6xl mb-4">🦉</div>
              <p className="font-medium mb-2 text-gray-900">{tool.short_description}</p>
              <p className="mb-4 text-gray-700">{tool.description}</p>
              
              <h3 className="font-semibold mb-2 text-gray-900">Key Features:</h3>
              <ul className="list-disc pl-5 mb-4 text-gray-700">
                {tool.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>

              <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
                <div className="w-full md:w-1/2">
                  <h3 className="font-semibold mb-2 text-gray-900">Pros:</h3>
                  <ul className="list-disc pl-5 text-gray-700">
                    {tool.pros.map((pro, index) => (
                      <li key={index}>{pro}</li>
                    ))}
                  </ul>
                </div>
                <div className="w-full md:w-1/2">
                  <h3 className="font-semibold mb-2 text-gray-900">Cons:</h3>
                  <ul className="list-disc pl-5 text-gray-700">
                    {tool.cons.map((con, index) => (
                      <li key={index}>{con}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6">
            <h3 className="font-semibold mb-2 text-gray-900">Rate this tool:</h3>
            <RatingComponent toolId={tool.id} />
          </div>
        </div>

        <div className="w-full lg:w-1/3">
          <Card className="bg-white shadow-sm">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2 text-gray-900">Primary Task</h3>
              <p className="text-gray-700 mb-4">{tool.tasks.name}</p>
              <div className="mb-4">
                <span className="font-medium text-gray-900">Pricing: </span>
                <span className="text-gray-700">{tool.pricing_type}</span>
              </div>
              <div className="mb-4">
                <span className="font-medium text-gray-900">Popular alternative: </span>
                <span className="text-gray-700">Alternative Tool</span>
              </div>
              <button className="w-full px-4 py-2 bg-gray-100 text-gray-800 rounded-md hover:bg-gray-200 transition-colors duration-300">
                View all alternatives
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}