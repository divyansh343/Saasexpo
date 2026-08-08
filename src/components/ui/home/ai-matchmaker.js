'use client'
import { useState } from 'react'
import { Sparkles, Wand2, ArrowRight, CheckCircle2, RefreshCw, Flame, Star, ExternalLink } from 'lucide-react'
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
    <div className="my-10 relative overflow-hidden rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-white via-indigo-50/40 to-white p-6 sm:p-8 shadow-xl">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold mb-2">
            <Wand2 className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
            AI Matchmaker Wizard v2.5
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            What do you want to create or solve today?
          </h3>
          <p className="text-slate-600 text-sm mt-1">
            Pick your goal below and our v2.5 AI Engine will surface top-rated SaaS tools instantly.
          </p>
        </div>

        {/* Pricing selector */}
        <div className="flex items-center gap-1.5 bg-slate-100/90 p-1.5 rounded-xl border border-slate-200 self-start md:self-auto">
          {['all', 'free', 'freemium'].map(p => (
            <button
              key={p}
              onClick={() => setSelectedPricing(p)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg capitalize transition-all ${
                selectedPricing === p
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {p === 'all' ? 'All Pricing' : p}
            </button>
          ))}
        </div>
      </div>

      {/* Preset Goal Pills */}
      <div className="flex flex-wrap gap-2.5 mb-8">
        {PRESET_GOALS.map(goal => (
          <button
            key={goal.id}
            onClick={() => setSelectedGoal(goal)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 border ${
              selectedGoal.id === goal.id
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-indigo-400 shadow-md shadow-indigo-600/20 scale-105'
                : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-slate-50 shadow-xs'
            }`}
          >
            {goal.label}
          </button>
        ))}
      </div>

      {/* Matched Tool Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {displayTools.map((tool) => (
          <div
            key={tool.id}
            className="glass-card rounded-2xl p-5 border border-slate-200 hover:border-indigo-300 transition-all flex flex-col justify-between group bg-white shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-sm font-bold text-indigo-600">
                    {tool.title?.charAt(0) || 'AI'}
                  </div>
                  <span className="text-xs font-semibold text-indigo-700 px-2 py-0.5 rounded bg-indigo-50 border border-indigo-200">
                    {tool.pricing_type ? tool.pricing_type.toUpperCase() : 'FREE'}
                  </span>
                </div>
                {tool.flames > 0 && (
                  <span className="flex items-center gap-1 text-xs text-orange-600 font-semibold">
                    <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" /> {tool.flames}
                  </span>
                )}
              </div>

              <h4 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mb-1">
                {tool.title}
              </h4>
              <p className="text-xs text-slate-500 line-clamp-2 mb-4">
                {tool.short_description || tool.headline || tool.description || 'Explore this recommended tool.'}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Match Score 98%
              </span>
              <Link
                href={`/tools/${tool.slug}`}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
              >
                Inspect Tool <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
