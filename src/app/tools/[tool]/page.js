import { notFound } from 'next/navigation'
import { Star, Flame, Check, MessageSquare } from 'lucide-react'
import { supabase } from '@/utils/supabase/supabase'
import { Card, CardContent, CardHeader, CardTitle } from '@/shadcn/ui/card'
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
    <div className="container mx-auto py-10">
      <div className="flex flex-col md:flex-row space-x-0 md:space-x-6">
        <div className="w-full md:w-2/3">
          <div className="flex flex-col md:flex-row items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              {/* <img src={tool.logo_url} alt={tool.title} className="w-16 h-16 object-contain" /> */}
              <div>
                <h1 className="text-2xl font-bold">{tool.title}</h1>
                <p className="text-gray-600">{tool.headline}</p>
              </div>
            </div>
            <div className="flex space-x-2 mt-4 md:mt-0">
              <button className="px-4 py-2 bg-blue-500 text-white rounded">Visit website</button>
              <button className="p-2 border border-gray-300 rounded">
                <MessageSquare className="w-5 h-5" />
              </button>
              <button className="p-2 border border-gray-300 rounded">
                <Star className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap space-x-2 items-center mb-4">
            <Badge>{tool.categories.name}</Badge>
            <Badge variant="outline">{tool.tasks.name}</Badge>
            <div className="flex items-center">
              <Star className="w-5 h-5 text-yellow-400 mr-1" />
              <span>{tool.stars}</span>
            </div>
            <div className="flex items-center">
              <Flame className="w-5 h-5 text-red-500 mr-1" />
              <span>{tool.flames}</span>
            </div>
            {tool.verified && (
              <Badge variant="success">
                <Check className="w-4 h-4 mr-1" /> Verified
              </Badge>
            )}
          </div>

          <Card>
            <CardContent className="p-6">
              {/* <img src={tool.banner_url} alt={tool.title} className="w-full h-48 object-cover mb-4 rounded" /> */}
              <p className="font-semibold mb-2">{tool.short_description}</p>
              <p className="mb-4">{tool.description}</p>
              
              <h3 className="font-semibold mb-2">Features:</h3>
              <ul className="list-disc pl-5 mb-4">
                {tool.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>

              <div className="flex flex-col md:flex-row space-x-0 md:space-x-4">
                <div className="w-full md:w-1/2">
                  <h3 className="font-semibold mb-2">Pros:</h3>
                  <ul className="list-disc pl-5">
                    {tool.pros.map((pro, index) => (
                      <li key={index}>{pro}</li>
                    ))}
                  </ul>
                </div>
                <div className="w-full md:w-1/2 mt-4 md:mt-0">
                  <h3 className="font-semibold mb-2">Cons:</h3>
                  <ul className="list-disc pl-5">
                    {tool.cons.map((con, index) => (
                      <li key={index}>{con}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6">
            <h3 className="font-semibold mb-2">Rate this tool:</h3>
            <RatingComponent toolId={tool.id} />
          </div>
        </div>

        <div className="w-full md:w-1/3 mt-6 md:mt-0">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">Primary task</h3>
              <p>{tool.tasks.name}</p>
              <div className="mt-4">
                <span className="font-semibold">Pricing: </span>
                <span>{tool.pricing_type}</span>
              </div>
              <div className="mt-2">
                <span className="font-semibold">Most popular alternative: </span>
                <span>Alternative Tool Name</span>
              </div>
              <button className="mt-4 w-full px-4 py-2 bg-gray-200 text-gray-800 rounded">
                View all alternatives
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
