import Link from 'next/link'
import { Star, Verified, ExternalLink, Flame, Sparkles, CheckCircle2, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { supabase } from '@/utils/supabase/supabase'

export default function ToolCard({ tool, category: categoryProp }) {
  const category = categoryProp || tool?.categories || tool?.category

  // Extract domain clean string
  const getDomain = (url) => {
    if (!url) return '';
    try {
      const domain = new URL(url.startsWith('http') ? url : `https://${url}`).hostname.replace('www.', '');
      return domain;
    } catch {
      return url;
    }
  };

  const domain = getDomain(tool.url)

  return (
    <div className="glass-card rounded-2xl overflow-hidden border border-slate-200/90 hover:border-indigo-300 transition-all duration-300 group flex flex-col justify-between relative shadow-xs hover:shadow-xl bg-white">
      {/* Banner / Header Image */}
      <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
        {tool.banner_url ? (
          <Link href={`/tools/${tool.slug}`} className="block w-full h-full">
            <Image
              src={tool.banner_url}
              alt={`${tool.title} banner`}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
            />
          </Link>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-indigo-50 via-purple-50 to-slate-100 flex items-center justify-center text-4xl">
            🔮
          </div>
        )}

        {/* Top Floating Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
          {tool.pricing_type ? (
            <span className="pointer-events-auto px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-white/90 backdrop-blur-md text-indigo-700 border border-indigo-200/80 shadow-xs">
              {tool.pricing_type}
            </span>
          ) : (
            <span className="pointer-events-auto px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-white/90 backdrop-blur-md text-emerald-700 border border-emerald-200/80 shadow-xs">
              FREE
            </span>
          )}

          {tool.verified && (
            <span className="pointer-events-auto px-2.5 py-1 rounded-lg text-[10px] font-semibold bg-indigo-600 text-white backdrop-blur-md flex items-center gap-1 shadow-sm">
              <Verified className="w-3.5 h-3.5 text-indigo-200" />
              Verified
            </span>
          )}
        </div>

        {/* Domain Badge Bottom Right */}
        {tool.url && (
          <div className="absolute bottom-2.5 right-2.5">
            <Link
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-md text-slate-700 hover:text-slate-900 text-[11px] font-medium flex items-center gap-1 border border-slate-200 hover:border-indigo-400 transition-all shadow-xs"
            >
              <ExternalLink className="w-3 h-3 text-indigo-600" />
              <span>{domain}</span>
            </Link>
          </div>
        )}
      </div>

      {/* Card Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Logo + Title Header */}
          <div className="flex items-start gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center flex-shrink-0 overflow-hidden shadow-xs mt-0.5">
              {tool.logo_url ? (
                <Image src={tool.logo_url} alt={tool.title} width={28} height={28} className="object-contain" />
              ) : (
                <span className="text-base font-bold text-indigo-600">{tool.title?.charAt(0) || 'A'}</span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <Link href={`/tools/${tool.slug}`} className="block">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                  {tool.title}
                </h3>
              </Link>
              <div className="flex items-center gap-2 mt-0.5">
                {category?.name && (
                  <Link
                    href={`/categories/${category.slug || ''}`}
                    className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
                  >
                    {category.name}
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Description snippet */}
          <p className="text-xs text-slate-600 line-clamp-2 mt-1 mb-3 leading-relaxed">
            {tool.short_description || tool.headline || tool.description || 'Next-gen AI tool for productivity and automation.'}
          </p>
        </div>

        {/* Footer Metrics */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
          {/* Flames / Rating */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-orange-600 font-semibold text-xs">
              <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
              <span>{tool.flames || 120}</span>
            </div>

            {tool.stars > 0 && (
              <div className="flex items-center gap-1 text-amber-600 font-semibold text-xs">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{tool.stars}</span>
              </div>
            )}
          </div>

          {/* Details CTA */}
          <Link
            href={`/tools/${tool.slug}`}
            className="text-xs font-semibold text-slate-600 hover:text-indigo-600 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
          >
            Details <ArrowUpRight className="w-3.5 h-3.5 text-indigo-600" />
          </Link>
        </div>
      </div>
    </div>
  )
}