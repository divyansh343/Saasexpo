import Link from 'next/link'
import { Star, ExternalLink, Flame, CheckCircle, CheckCheck, CheckCheckIcon, CheckCircleIcon, CheckCircle2 } from 'lucide-react'
import { Card, CardContent } from '@/shadcn/ui/card'
import { Badge } from '@/shadcn/ui/badge'
import Image from 'next/image'
import { supabase } from '@/utils/supabase/supabase'

export default async function ToolCard({ tool }) {
  const { data: category } = await supabase
    .from('categories')
    .select('name')
    .eq('id', tool.category_id)
    .single()

  const { data: task } = await supabase
    .from('tasks')
    .select('name')
    .eq('id', tool.task_id)
    .single()

  console.log(tool)

  return (
    <Card className="w-full bg-white text-gray-800 rounded-lg overflow-hidden hover:drop-shadow transition-shadow duration-300">
      <CardContent className="p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3">
          <div className="flex items-center space-x-3 mb-2 sm:mb-0">
            <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
              {tool.logo_url5 ? (
                <Image src={tool.logo_url} alt={tool.title} width={36} height={36} className="object-contain" />
              ) : (
                <span className="text-2xl">🦉</span>
              )}
            </div>
            <div>
              <h2 className="text-xl font-semibold flex items-center flex-wrap">
                {tool.title}
                {tool.verified && (
                  <CheckCircle2 className="ml-2 w-5 h-5 text-green-500" />
                )}
              </h2>
              <div className="flex items-center text-sm mt-1 flex-wrap">
                <Badge variant="secondary" className="mr-2 bg-blue-500 hover:bg-blue-600 text-white mb-1 sm:mb-0">
                  {tool.pricing_type}
                </Badge>
                <span className="text-gray-600">{category ? category.name : 'Uncategorized'}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3 h-3 ${i < tool.stars ? 'fill-yellow-400 stroke-yellow-400' : 'stroke-gray-400'}`} />
            ))}
            <span className="text-sm ml-1 text-gray-600">({tool.stars})</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          {tool.tags.slice(0, 5).map((tag, index) => (
            <Badge key={index} variant="secondary" className=" bg-gray-200 font-normal text-xs hover:bg-gray-300 text-gray-700 cursor-pointer">
              {tag.toUpperCase()}
            </Badge>
          ))}
        </div>
        {/* <div className="text-sm mb-3 text-gray-600">
          <span>
            {tool.short_description}
          </span>
        </div> */}
        <div className="text-sm mb-4 text-gray-700">
          <p>
            {tool.description}
          </p>
        </div>
        {/* <div className="flex justify-between items-end text-sm mb-4 flex-wrap">
          <span className="text-gray-600 mb-2 sm:mb-0">Task: {task ? task.name : 'Unspecified'}</span>
          <span className="flex items-center text-orange-500">
            <Flame className="w-5 h-5 mr-1" />
            {tool.flames} Flames
          </span>
        </div> */}

      </CardContent>
      <div className="bg-gray-100 text-sm text-gray-600 p-3 flex justify-between items-center">
        <span className="text-gray-600">{task ? task.name : 'Unspecified'}</span>
        <Link href={`/tools/${tool.slug}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-gray-800 transition-colors duration-300">
          <ExternalLink className="w-5 h-5 mr-2" />
          Visit Website
        </Link>
      </div>
    </Card>
  )
}