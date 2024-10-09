import Link from 'next/link'
import { Star, Flame, ExternalLink, Tag } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/shadcn/ui/card'
import { Badge } from '@/shadcn/ui/badge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/shadcn/ui/tooltip'

export default function ToolCard({ tool }) {
  return (
    <Link href={`/tools/${tool.slug}`}>
      <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer h-full flex flex-col bg-dracula-bg border border-dracula-selection">
        <CardContent className="p-4 flex-grow">
          <div className="flex items-center mb-2">
            <div className="w-10 h-10 bg-dracula-selection rounded-lg mr-3 flex items-center justify-center">
              {/* Tool icon placeholder */}
              <span className="text-2xl">🦉</span>
            </div>
            <div>
              <h3 className="text-base font-semibold text-dracula-fg">{tool.title}</h3>
              <p className="text-xs text-dracula-comment">{tool.short_description}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1 mb-3">
            {tool.tags.slice(0, 3).map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs px-2 py-0.5 bg-dracula-selection text-dracula-cyan">
                {tag}
              </Badge>
            ))}
            {tool.tags.length > 3 && (
              <Badge variant="secondary" className="text-xs px-2 py-0.5 bg-dracula-selection text-dracula-cyan">
                +{tool.tags.length - 3}
              </Badge>
            )}
          </div>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <span className="flex items-center text-dracula-yellow">
                <Star className="w-4 h-4 mr-1" />
                {tool.stars}
              </span>
              <span className="flex items-center text-dracula-orange">
                <Flame className="w-4 h-4 mr-1" />
                {tool.flames}
              </span>
            </div>
            <div className="flex items-center text-dracula-green">
              <span className="mr-1">Hoot Details</span>
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}