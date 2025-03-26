import Link from 'next/link'
import { Star, ExternalLink, Verified, Link2 } from 'lucide-react'
import { Card, CardContent } from '@/shadcn/ui/card'
import { Badge } from '@/shadcn/ui/badge'
import Image from 'next/image'
import { supabase } from '@/utils/supabase/supabase'
import { firstLetterCap } from '@/utils/index'

export default async function ToolCard({ tool }) {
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

  // Extract domain from URL
  const getDomain = (url) => {
    if (!url) return '';
    try {
      const domain = new URL(url.startsWith('http') ? url : `https://${url}`).hostname.replace('www.', '');
      return domain;
    } catch {
      return url;
    }
  };

  return (
    <Card className="w-full glass text-gray-800 overflow-hidden hover:shadow-md transition-all duration-300 border border-gray-100 rounded-xl group relative">
      <Link href={`/tools/${tool.slug}`} className='cursor-pointer' >
        <div className="relative">
          {tool.banner_url ? (
            <>
              <Image
                src={tool.banner_url}
                alt={`${tool.title} banner`}
                width={800}
                height={400}
                className="w-full h-48 object-cover rounded-t-xl"
              />
              {tool.verified && (
                <Badge className="absolute top-2 right-2 bg-white text-blue-600 shadow-sm flex items-center gap-1 rounded-xl">
                  <Verified className="w-4 h-4" />
                  Verified
                </Badge>
              )}
              {tool.url && (
                <div className="absolute bottom-2 right-2 flex justify-between items-end">
                  <Link
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/90 backdrop-blur-sm text-blue-600 hover:text-blue-800 text-xs px-2 py-1 rounded flex items-center gap-1 shadow-sm border border-gray-200 transition-colors"
                  >
                    <Link2 className="w-3 h-3" />
                    <span className="truncate max-w-[180px] text-black">{getDomain(tool.url)}</span>
                  </Link>
                </div>
              )}
            </>
          ) : (
            <div className="w-full h-48 bg-gradient-to-br from-blue-50 to-purple-50 rounded-t-xl flex items-center justify-center text-6xl">
              🦉
            </div>
          )}
        </div>
      </Link>
      <CardContent className="p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3">
          <div className="flex items-center space-x-3 mb-2 sm:mb-0">
            <div className="w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
              {tool.logo_url ? (
                <Image src={tool.logo_url} alt={tool.title} width={30} height={30} className="object-contain" />
              ) : (
                <Image src='/images/9.png' alt={tool.title} width={30} height={30} className="object-contain" />
              )}
            </div>
            <div>
              <Link href={`/tools/${tool.slug}`} className='cursor-pointer'>
                <h2 className="text-lg font-medium flex items-center flex-wrap group-hover:text-blue-600 transition-colors">
                  {tool.title}
                </h2>
              </Link>
              <div className="flex items-center text-sm flex-wrap gap-1 mt-1">
                <Link href={`/categories/${category ? category.slug : ''}`} className="text-blue-600 hover:text-blue-800 text-xs">
                  {category ? category.name : 'N/A'}
                </Link>
                {/* {tool.pricing_type && (
                  <Badge variant="outline" className="text-xs font-medium px-2 py-0.5 border-gray-200">
                    {firstLetterCap(tool.pricing_type)}
                  </Badge>
                )} */}
              </div>
            </div>
          </div>
          {tool.stars > 0 && (
            <div className="flex items-center bg-gray-50 px-2 py-1 rounded-md">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-3 h-3 ${i < tool.stars ? 'fill-yellow-400 stroke-yellow-400' : 'stroke-gray-400'}`} />
              ))}
              <span className="text-xs ml-1 text-gray-600">({tool.stars})</span>
            </div>
          )}
        </div>

        {tool.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3 mt-2">
            {tool.tags.slice(0, 2).map((tag, index) => (
              <Badge key={index} variant="secondary" className="bg-blue-50 font-normal text-xs hover:bg-blue-100 text-blue-700 cursor-pointer border border-blue-100">
                {firstLetterCap(tag)}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}