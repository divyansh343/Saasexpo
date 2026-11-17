'use client'
import Link from 'next/link'
import { Star, ExternalLink, ShieldCheck, Zap } from 'lucide-react'
import Image from 'next/image'
import { firstLetterCap } from '@/utils/index'

export default function WebsiteCard({ tool }) {
  const category = tool?.categories || tool?.category
  const task = tool?.tasks || tool?.task

  return (
    <div className="w-full text-slate-900 overflow-hidden rounded-3xl liquid-glass p-4 shadow-sm hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-300">
      {tool.banner_url ? (
        <div className="relative h-44 w-full rounded-2xl overflow-hidden mb-4 border border-white/90">
          <Image src={tool.banner_url} alt={`${tool.title} banner`} fill className="object-cover" />
        </div>
      ) : (
        <div className="w-full h-40 bg-slate-100 rounded-2xl flex items-center justify-center text-4xl mb-4 text-sky-600">
          ⚡
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white border border-slate-100 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xs">
              {tool.logo_url ? (
                <Image src={tool.logo_url} alt={tool.title} width={28} height={28} className="object-contain" />
              ) : (
                <span className="font-bold text-sky-600">{tool.title?.charAt(0) || 'S'}</span>
              )}
            </div>
            <div>
              <Link href={`/tools/${tool.slug}`}>
                <h2 className="text-base font-bold text-slate-900 flex items-center hover:text-sky-600 transition-colors">
                  {tool.title}
                  {tool.verified && (
                    <ShieldCheck className="ml-1 w-4 h-4 text-sky-600" />
                  )}
                </h2>
              </Link>
              <div className="flex items-center text-xs text-slate-500 gap-2 mt-0.5">
                <Link href={`/categories/${category ? category.slug : ''}`} className="hover:text-sky-600">
                  {category ? category.name : 'General'}
                </Link>
                <span className="px-2 py-0.5 rounded-full liquid-pill text-slate-700 text-[10px] font-mono">
                  {firstLetterCap(tool.pricing_type || 'Free')}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 text-xs text-amber-500 font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{tool.stars || 5.0}</span>
          </div>
        </div>

        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
          {tool.description || tool.short_description || 'Next-gen verified SaaS tool.'}
        </p>

        <div className="pt-3 border-t border-slate-200/60 flex justify-between items-center text-xs">
          <Link href={`/tasks/${task ? task.slug : ''}`} className="text-slate-500 hover:text-slate-900">
            {task ? task.name : 'Workflow'}
          </Link>
          <Link href={`/tools/${tool.slug}`} className="flex items-center gap-1 text-sky-600 hover:text-sky-700 font-semibold">
            <span>Explore</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
