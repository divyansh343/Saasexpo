'use client'
import { useState } from 'react'
import { Sparkles, Wand2, ArrowRight, CheckCircle2, RefreshCw, Flame, Star, ExternalLink, Zap } from 'lucide-react'
import Link from 'next/link'

const PRESET_GOALS = [
  { id: 'art', label: 'AI Art & Image Gen 🎨', categoryName: 'Design', tags: ['art', 'image', 'generator', 'design'] },
  { id: 'writing', label: 'AI Writing & Copy ✍️', categoryName: 'Productivity', tags: ['writing', 'copywriting', 'content', 'seo'] },
  { id: 'saas', label: 'Build SaaS MVP 🚀', categoryName: 'Development', tags: ['developer', 'code', 'saas', 'no-code'] },
  { id: 'automation', label: 'Workflow Automation ⚡', categoryName: 'Automation', tags: ['automation', 'workflow', 'bot'] },
  { id: 'fantasy', label: 'Fantasy & Worldbuilding 🔮', categoryName: 'Gaming', tags: ['fantasy', 'story', 'game', 'rpg'] },
  { id: 'video', label: 'Video & Audio AI 🎥', categoryName: 'Marketing', tags: ['video', 'audio', 'voice', 'media'] },
]

export default function AIMatchmaker({ tools = [] }) {
  const [selectedGoal, setSelectedGoal] = useState(PRESET_GOALS[0])
  const [selectedPricing, setSelectedPricing] = useState('all')

  // Filter tools matching selected goal and pricing
  const matchedTools = tools.filter(tool => {
    const matchesPricing = selectedPricing === 'all' || tool.pricing_type === selectedPricing
    const titleLower = (tool.title || '').toLowerCase()
    const descLower = (tool.description || tool.short_description || tool.headline || '').toLowerCase()
    const tagsStr = (tool.tags || []).join(' ').toLowerCase()

    const matchesGoal = selectedGoal.tags.some(tag => 
      titleLower.includes(tag) || descLower.includes(tag) || tagsStr.includes(tag)
    )

    return matchesPricing && matchesGoal
  }).slice(0, 3)

  // Fallback tools if no exact match found
  const displayTools = matchedTools.length > 0 ? matchedTools : tools.slice(0, 3)

  return (
    <div className="my-10 relative overflow-hidden rounded-3xl liquid-glass p-6 sm:p-8 shadow-xl shadow-slate-200/50">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 relative z-10">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100/80 border border-sky-200 text-sky-800 text-xs font-semibold mb-2 shadow-xs">
            <Wand2 className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            AI Matchmaker Engine v2.5
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            What are you building today?
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">
            Select your workflow goal below and our matching engine will surface top-rated verified SaaS platforms.
          </p>
        </div>

        {/* Pricing selector */}
        <div className="flex items-center gap-1 bg-slate-100/80 p-1 rounded-full border border-slate-200/60 self-start md:self-auto shadow-inner">
          {['all', 'free', 'freemium'].map(p => (
            <button
              key={p}
              onClick={() => setSelectedPricing(p)}
              className={`px-3.5 py-1 rounded-full text-xs font-semibold capitalize transition-all ${
                selectedPricing === p
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Goal selection buttons */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2 mb-6 relative z-10">
        {PRESET_GOALS.map((goal) => {
          const isSelected = selectedGoal.id === goal.id
          return (
            <button
              key={goal.id}
              onClick={() => setSelectedGoal(goal)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                isSelected
                  ? 'bg-[#0071e3] text-white border-transparent shadow-[0_4px_14px_rgba(0,113,227,0.3)]'
                  : 'liquid-pill text-slate-700 hover:text-slate-900'
              }`}
            >
              {goal.label}
            </button>
          )
        })}
      </div>

      {/* Matched Tools Display */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 relative z-10">
        {displayTools.map((tool) => (
          <div
            key={tool.id}
            className="rounded-2xl bg-white/70 border border-white/90 hover:border-sky-300 p-4 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-lg hover:shadow-sky-500/10"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 font-mono bg-sky-100/80 px-2 py-0.5 rounded-full border border-sky-200">
                  {tool.pricing_type || 'FREE'}
                </span>
                <div className="flex items-center gap-1 text-xs text-amber-500 font-semibold">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{tool.stars || 5.0}</span>
                </div>
              </div>

              <Link href={`/tools/${tool.slug}`}>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-sky-600 transition-colors truncate">
                  {tool.title}
                </h4>
              </Link>

              <p className="text-xs text-slate-600 line-clamp-2 mt-1 leading-relaxed">
                {tool.short_description || tool.headline || tool.description || 'Verified AI software solution.'}
              </p>
            </div>

            <div className="pt-3 mt-3 border-t border-slate-200/60 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 font-mono">
                🔥 {tool.flames || 120} flames
              </span>
              <Link
                href={`/tools/${tool.slug}`}
                className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
              >
                Inspect <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
