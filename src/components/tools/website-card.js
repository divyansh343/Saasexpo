import Link from 'next/link'
import { Star, ExternalLink, VerifiedIcon } from 'lucide-react'
import { Card, CardContent } from '@/shadcn/ui/card'
import { Badge } from '@/shadcn/ui/badge'
import Image from 'next/image'
import { supabase } from '@/utils/supabase/supabase'
import { firstLetterCap } from '@/utils/index'

export default async function WebsiteCard({ tool }) {
  const { data: category } = await supabase
    .from('categories')
    .select('name, slug')
    .eq('id', tool.category_id)
    .single()

  const { data: task } = await supabase
    .from('tasks')
    .select('name, slug')
    .eq('id', tool.task_id)
    .single()

  return (
    // <Link href={`/tools/${tool.slug}`} className='cursor-pointer' target="_blank" rel="noopener noreferrer" >
    <Card className="w-full text-gray-800 overflow-hidden hover:bg-blue-50/30 transition-shadow duration-300 bg-white">

      {tool.banner_url ? (
        <Image src={tool.banner_url} alt={`${tool.title} banner`} width={800} height={400} className="w-full  object-cover rounded-lg mb-4 my-5" />
      ) : (
        <div className="w-full h-48 bg-blue-50 rounded-lg flex items-center justify-center text-6xl mb-4">🦉</div>
      )}
      <CardContent className="p-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3">
          <div className="flex items-center space-x-3 mb-2 sm:mb-0">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              {tool.logo_url ? (
                <Image src={tool.logo_url} alt={tool.title} width={40} height={40} className="object-contain" />
              ) : (
                <Image src='/images/9.png' alt={tool.title} width={36} height={36} className="object-contain" />
              )}
            </div>
            <div>
              <Link href={`/tools/${tool.slug}`} className='cursor-pointer' >
                <h2 className="text-lg font-medium flex items-center flex-wrap">
                  {tool.title}
                  {tool.verified && (
                    <VerifiedIcon className="ml-1 w-5 h-5 text-yellow-500" />
                    // <CheckCircle2 className="ml-2 w-5 h-5 text-blue-500" />
                  )}
                </h2>
              </Link>
              <div className="flex items-center text-sm flex-wrap">
                <Link href={`/categories/${category ? category.slug : ''}`} className="text-blue-600 hover:text-blue-800">
                  {category ? category.name : 'N/A'}
                </Link>
                <Badge variant="outline" className="ml-2  mb-1 sm:mb-0">
                  {firstLetterCap(tool.pricing_type)}
                </Badge>
              </div>
            </div>
          </div>
          <div className="hidden sm:flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3 h-3 ${i < tool.stars ? 'fill-yellow-400 stroke-yellow-400' : 'stroke-gray-400'}`} />
            ))}
            <span className="text-sm ml-1 text-gray-600">({tool.stars})</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          {tool.tags.slice(0, 2).map((tag, index) => (
            <Badge key={index} variant="secondary" className="bg-blue-100 font-normal text-xs hover:bg-blue-200 text-blue-700 cursor-pointer">
              {firstLetterCap(tag)}
            </Badge>
          ))}
        </div>
        <Link href={`/tools/${tool.slug}`} className='cursor-pointer' >
          <div className="text-sm text-gray-700">
            <p>
              {tool.description.length > 90 ? `${tool.description.substring(0, 90)}...` : tool.description}
            </p>
          </div>
        </Link>

      </CardContent>
      <div className="bg-blue-50 text-sm text-blue-600 px-3 py-2 flex justify-between items-center">
        <Link href={`/tasks/${task ? task.slug : ''}`} className="hover:text-blue-800 transition-colors duration-300">
          {task ? task.name : 'Unspecified'}
        </Link>
        <Link href={`/tools/${tool.slug}`} className="flex items-center hover:text-blue-800 transition-colors duration-300">
          <ExternalLink className="w-5 h-5 mr-2" />
          Visit {tool.title}
        </Link>
      </div>
    </Card>
    // </Link>
  )
}
