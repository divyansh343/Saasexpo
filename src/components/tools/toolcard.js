import Link from 'next/link'
import { Star, Flame, ExternalLink } from 'lucide-react'
import { Card, CardContent } from '@/shadcn/ui/card'
import { Badge } from '@/shadcn/ui/badge'

export default function ToolCard({ tool }) {
  return (
    <Link href={`/tools/${tool.slug}`}>
      <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer h-full flex flex-col bg-white border border-gray-200">
        <CardContent className="p-6 flex-grow">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-gray-100 rounded-full mr-4 flex items-center justify-center">
              <span className="text-2xl">🦉</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{tool.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{tool.short_description}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {tool.tags.slice(0, 3).map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs px-2 py-1 bg-gray-100 text-gray-700">
                {tag}
              </Badge>
            ))}
            {tool.tags.length > 3 && (
              <Badge variant="secondary" className="text-xs px-2 py-1 bg-gray-100 text-gray-700">
                +{tool.tags.length - 3}
              </Badge>
            )}
          </div>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4">
              <span className="flex items-center text-amber-500">
                <Star className="w-4 h-4 mr-1" />
                {tool.stars}
              </span>
              <span className="flex items-center text-orange-500">
                <Flame className="w-4 h-4 mr-1" />
                {tool.flames}
              </span>
            </div>
            <div className="flex items-center text-blue-600">
              <span className="mr-2">View Details</span>
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}