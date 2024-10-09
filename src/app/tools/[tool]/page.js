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
    <div className="container mx-auto py-10 bg-dracula-bg text-dracula-fg">
      <div className="flex flex-col md:flex-row space-x-0 md:space-x-6">
        <div className="w-full md:w-2/3">
          <div className="flex flex-col md:flex-row items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-dracula-purple rounded-full flex items-center justify-center text-3xl">🦉</div>
              <div>
                <h1 className="text-2xl font-bold text-dracula-pink">{tool.title}</h1>
                <p className="text-dracula-comment">{tool.headline}</p>
              </div>
            </div>
            <div className="flex space-x-2 mt-4 md:mt-0">
              <button className="px-4 py-2 bg-dracula-purple text-dracula-fg rounded hover:bg-dracula-pink transition-colors duration-300">Hoot at website</button>
              <button className="p-2 bg-dracula-current rounded hover:bg-dracula-comment transition-colors duration-300">
                <MessageSquare className="w-5 h-5 text-dracula-fg" />
              </button>
              <button className="p-2 bg-dracula-current rounded hover:bg-dracula-comment transition-colors duration-300">
                <Star className="w-5 h-5 text-dracula-yellow" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap space-x-2 items-center mb-4">
            <Badge className="bg-dracula-purple text-dracula-fg">{tool.categories.name}</Badge>
            <Badge variant="outline" className="text-dracula-comment border-dracula-comment">{tool.tasks.name}</Badge>
            <div className="flex items-center">
              <Star className="w-5 h-5 text-dracula-yellow mr-1" />
              <span>{tool.stars}</span>
            </div>
            <div className="flex items-center">
              <Flame className="w-5 h-5 text-dracula-orange mr-1" />
              <span>{tool.flames}</span>
            </div>
            {tool.verified && (
              <Badge variant="success" className="bg-dracula-green text-dracula-bg">
                <Check className="w-4 h-4 mr-1" /> Verified
              </Badge>
            )}
          </div>

          <Card className="bg-dracula-current">
            <CardContent className="p-6">
              <div className="w-full h-48 bg-dracula-purple rounded flex items-center justify-center text-6xl mb-4">🦉</div>
              <p className="font-semibold mb-2 text-dracula-cyan">{tool.short_description}</p>
              <p className="mb-4 text-dracula-fg">{tool.description}</p>
              
              <h3 className="font-semibold mb-2 text-dracula-pink">Owl-some Features:</h3>
              <ul className="list-disc pl-5 mb-4 text-dracula-fg">
                {tool.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>

              <div className="flex flex-col md:flex-row space-x-0 md:space-x-4">
                <div className="w-full md:w-1/2">
                  <h3 className="font-semibold mb-2 text-dracula-green">Hoots (Pros):</h3>
                  <ul className="list-disc pl-5 text-dracula-fg">
                    {tool.pros.map((pro, index) => (
                      <li key={index}>{pro}</li>
                    ))}
                  </ul>
                </div>
                <div className="w-full md:w-1/2 mt-4 md:mt-0">
                  <h3 className="font-semibold mb-2 text-dracula-red">Screeches (Cons):</h3>
                  <ul className="list-disc pl-5 text-dracula-fg">
                    {tool.cons.map((con, index) => (
                      <li key={index}>{con}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6">
            <h3 className="font-semibold mb-2 text-dracula-orange">Hoot your rating:</h3>
            <RatingComponent toolId={tool.id} />
          </div>
        </div>

        <div className="w-full md:w-1/3 mt-6 md:mt-0">
          <Card className="bg-dracula-current">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2 text-dracula-pink">Primary Owl Task</h3>
              <p className="text-dracula-fg">{tool.tasks.name}</p>
              <div className="mt-4">
                <span className="font-semibold text-dracula-cyan">Pricing: </span>
                <span className="text-dracula-fg">{tool.pricing_type}</span>
              </div>
              <div className="mt-2">
                <span className="font-semibold text-dracula-cyan">Most popular alternative owl: </span>
                <span className="text-dracula-fg">Alternative Owl Tool</span>
              </div>
              <button className="mt-4 w-full px-4 py-2 bg-dracula-purple text-dracula-fg rounded hover:bg-dracula-pink transition-colors duration-300">
                View all owl alternatives
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}