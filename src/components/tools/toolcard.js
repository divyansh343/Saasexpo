import Link from 'next/link'
import { Star, Flame, ExternalLink, Tag } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/shadcn/ui/card'
import { Badge } from '@/shadcn/ui/badge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/shadcn/ui/tooltip'

export default function ToolCard({ tool }) {
  return (
    <Link href={`/tools/${tool.slug}`}>
      <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer h-full flex flex-col">
        <CardContent className="p-3 flex-grow">
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-base font-semibold truncate">{tool.title}</h3>
            <div className="flex items-center space-x-1 text-xs text-gray-500">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <span className="flex items-center">
                      <Star className="w-3 h-3 text-yellow-400 mr-0.5" />
                      {tool.stars}
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>Stars</TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <span className="flex items-center">
                      <Flame className="w-3 h-3 text-red-500 mr-0.5" />
                      {tool.flames}
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>Flames</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
          <p className="text-xs text-gray-600 mb-2 line-clamp-2">{tool.short_description}</p>
          <div className="flex flex-wrap gap-1 mb-1">
            {tool.tags.slice(0, 3).map((tag, index) => (
              <Badge key={index} variant="outline" className="text-xs px-1.5 py-0 bg-gray-100">
                <Tag className="w-2 h-2 mr-1" />
                {tag}
              </Badge>
            ))}
            {tool.tags.length > 3 && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Badge variant="outline" className="text-xs px-1.5 py-0 bg-gray-100">+{tool.tags.length - 3}</Badge>
                  </TooltipTrigger>
                  <TooltipContent>{tool.tags.slice(3).join(', ')}</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        </CardContent>
        <CardFooter className="p-2 pt-0 text-xs text-blue-600 hover:text-blue-800 flex items-center justify-end">
          View Details
          <ExternalLink className="w-3 h-3 ml-1" />
        </CardFooter>
      </Card>
    </Link>
  )
}