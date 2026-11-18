'use client'
import Link from 'next/link'
import { Star, ExternalLink, Flame, ArrowUpRight, Zap, ShieldCheck } from 'lucide-react'
import Image from 'next/image'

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

  // Apple iOS / macOS Liquid Glass Card
  return (
    <div className="group relative rounded-3xl liquid-glass p-4 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-sm hover:shadow-xl hover:shadow-sky-500/10">
      {/* Banner / Header Image */}
      <div className="relative h-40 w-full rounded-2xl bg-slate-100 overflow-hidden mb-3 border border-white/90 shadow-inner">
        {tool.banner_url ? (
          <Link
            href={`/tools/${tool.slug}`}
            aria-label={`View full review of ${tool.title}`}
            className="block w-full h-full"
          >
            <Image
              src={tool.banner_url}
              alt={`${tool.title} - ${tool.short_description || 'verified software dashboard'}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-sky-100/60 via-indigo-50 to-pink-50 flex items-center justify-center text-3xl">
            ⚡
          </div>
        )}

        {/* Top Floating Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
          {tool.pricing_type ? (
            <span className="pointer-events-auto px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider liquid-pill text-slate-800 shadow-xs">
              {tool.pricing_type}
            </span>
          ) : (
            <span className="pointer-events-auto px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-xs">
              FREE
            </span>
          )}

          {tool.verified ? (
            <span className="pointer-events-auto powered-by-badge px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1">
              <Zap className="w-3 h-3 fill-sky-600 text-sky-600" />
              Powered by SaaSExpo
            </span>
          ) : (
            <span className="pointer-events-auto px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/80 backdrop-blur-md text-slate-600 border border-white/90 flex items-center gap-1 shadow-xs">
              <ShieldCheck className="w-3 h-3 text-sky-600" />
              Verified
            </span>
          )}
        </div>

        {/* Domain Badge Bottom Right */}
        {tool.url && (
          <div className="absolute bottom-2 right-2">
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit official website of ${tool.title}`}
              className="px-2.5 py-0.5 rounded-full liquid-pill text-slate-700 hover:text-slate-900 text-[10px] font-mono flex items-center gap-1 transition-all"
            >
              <ExternalLink className="w-2.5 h-2.5 text-sky-600" />
              <span>{domain}</span>
            </a>
          </div>
        )}
      </div>

      {/* Card Content Body */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          {/* Logo + Title Header */}
          <div className="flex items-start gap-3 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-white border border-slate-100 flex items-center justify-center flex-shrink-0 overflow-hidden shadow-xs mt-0.5">
              {tool.logo_url ? (
                <Image
                  src={tool.logo_url}
                  alt={`${tool.title} logo`}
                  width={26}
                  height={26}
                  className="object-contain"
                />
              ) : (
                <span className="text-sm font-black text-sky-600">{tool.title?.charAt(0) || 'S'}</span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <Link
                href={`/tools/${tool.slug}`}
                aria-label={`Read ${tool.title} benchmarks and specs`}
                className="block"
              >
                <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-sky-600 transition-colors truncate">
                  {tool.title}
                </h3>
              </Link>
              <div className="flex items-center gap-2 mt-0.5">
                {category?.name && (
                  <Link
                    href={`/categories/${category.slug || ''}`}
                    aria-label={`View category: ${category.name}`}
                    className="text-[11px] font-semibold text-slate-500 hover:text-sky-600 transition-colors"
                  >
                    {category.name}
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Description snippet */}
          <p className="text-xs text-slate-600 line-clamp-2 mt-1 mb-3 leading-relaxed">
            {tool.short_description || tool.headline || tool.description || 'Next-gen verified software for productivity and automation.'}
          </p>
        </div>

        {/* Footer Metrics */}
        <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs">
          {/* Flames / Rating */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-orange-600 font-semibold text-xs" title="Builder Flames">
              <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
              <span>{tool.flames || 120}</span>
            </div>

            {tool.stars > 0 && (
              <div className="flex items-center gap-1 text-amber-600 font-semibold text-xs" title="Community Score">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span>{tool.stars}</span>
              </div>
            )}
          </div>

          {/* Details CTA */}
          <Link
            href={`/tools/${tool.slug}`}
            aria-label={`View full benchmarks, pricing, and reviews for ${tool.title}`}
            className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
          >
            <span>Review</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-sky-600" />
          </Link>
        </div>
      </div>
    </div>
  )
}
