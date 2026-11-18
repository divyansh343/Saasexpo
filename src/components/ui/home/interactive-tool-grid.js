'use client'
import { useState } from 'react'
import { Search, Sparkles, Filter, CheckCircle2, Flame, RefreshCw, Star, Layers, ArrowRight, Zap, ShieldCheck } from 'lucide-react'
import ToolCard from '@/components/tools/toolcard'
import Link from 'next/link'
import { useSponsorModal } from '@/components/ui/sponsor-context'

export default function InteractiveToolGrid({
  initialTools = [],
  categories = [],
  searchQuery: externalSearchQuery,
  setSearchQuery: externalSetSearchQuery
}) {
  const [internalSearchQuery, setInternalSearchQuery] = useState('')
  const { openSponsorModal } = useSponsorModal()

  const searchQuery = externalSearchQuery !== undefined ? externalSearchQuery : internalSearchQuery
  const setSearchQuery = externalSetSearchQuery || setInternalSearchQuery

  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedPricing, setSelectedPricing] = useState('all')
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [sortBy, setSortBy] = useState('newest')

  // Filter tools client-side
  let filteredTools = initialTools.filter(tool => {
    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      const titleMatch = (tool.title || '').toLowerCase().includes(q)
      const descMatch = (tool.short_description || tool.headline || tool.description || '').toLowerCase().includes(q)
      const tagMatch = (tool.tags || []).some(t => String(t).toLowerCase().includes(q))
      if (!titleMatch && !descMatch && !tagMatch) return false
    }

    // Category match
    if (selectedCategory !== 'all' && tool.category_id !== selectedCategory) {
      return false
    }

    // Pricing match
    if (selectedPricing !== 'all') {
      if (selectedPricing === 'free' && tool.pricing_type && tool.pricing_type !== 'free') return false
      if (selectedPricing === 'freemium' && tool.pricing_type !== 'freemium') return false
      if (selectedPricing === 'paid' && tool.pricing_type !== 'paid' && tool.pricing_type !== 'premium') return false
    }

    // Verified match
    if (verifiedOnly && !tool.verified) {
      return false
    }

    return true
  })

  // Sort tools
  filteredTools = [...filteredTools].sort((a, b) => {
    if (sortBy === 'flames') return (b.flames || 0) - (a.flames || 0)
    if (sortBy === 'rating') return (b.stars || 0) - (a.stars || 0)
    return new Date(b.created_at || 0) - new Date(a.created_at || 0)
  })

  const resetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('all')
    setSelectedPricing('all')
    setVerifiedOnly(false)
    setSortBy('newest')
  }

  const hasActiveFilters = searchQuery.trim() !== '' || selectedCategory !== 'all' || selectedPricing !== 'all' || verifiedOnly || sortBy !== 'newest'

  return (
    <div className="space-y-6">
      {/* iOS/macOS Liquid Glass Controls Bar */}
      <div className="rounded-3xl liquid-glass p-4 sm:p-5 shadow-lg shadow-slate-200/50 space-y-4">
        {/* Top Controls: Search + Pricing + Sort */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              name="filter-search"
              aria-label="Filter software tools by keyword, title, or tag"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by keyword, title, or tag..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/80 border border-slate-200/80 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition-all shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                aria-label="Clear search input"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-900"
              >
                Clear
              </button>
            )}
          </div>

          {/* Pricing Toggle Pills (macOS Segmented Control) */}
          <div className="flex items-center gap-1 bg-slate-100/80 p-1 rounded-full border border-slate-200/60 overflow-x-auto scrollbar-hide shadow-inner">
            {[
              { id: 'all', label: 'All Pricing' },
              { id: 'free', label: 'Free' },
              { id: 'freemium', label: 'Freemium' },
              { id: 'paid', label: 'Paid' },
            ].map(p => (
              <button
                key={p.id}
                onClick={() => setSelectedPricing(p.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedPricing === p.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/40'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Sort By & Verified Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setVerifiedOnly(!verifiedOnly)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all border ${
                verifiedOnly
                  ? 'bg-sky-50 border-sky-300 text-sky-800 shadow-xs'
                  : 'liquid-pill text-slate-600 hover:text-slate-900'
              }`}
            >
              <Zap className={`w-3.5 h-3.5 ${verifiedOnly ? 'fill-sky-600 text-sky-600' : 'text-slate-400'}`} />
              <span>Partner Verified</span>
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3.5 py-2 rounded-full bg-white/90 border border-slate-200 text-slate-800 text-xs font-semibold focus:outline-none focus:border-sky-500 cursor-pointer shadow-xs"
            >
              <option value="newest">Sort: Newest</option>
              <option value="flames">Sort: Most Flames 🔥</option>
              <option value="rating">Sort: Highest Rated ⭐</option>
            </select>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="p-2 rounded-full liquid-pill text-slate-500 hover:text-slate-900"
                title="Reset Filters"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Categories Pills Row */}
        {categories.length > 0 && (
          <div className="pt-2 border-t border-slate-200/60 flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-[#0071e3] text-white shadow-xs'
                  : 'liquid-pill text-slate-600 hover:text-slate-900'
              }`}
            >
              All Categories ({initialTools.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#0071e3] text-white shadow-xs'
                    : 'liquid-pill text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-2">
        <span>
          Showing <strong className="text-slate-900">{filteredTools.length}</strong> software listings
        </span>
        <button
          onClick={openSponsorModal}
          className="text-sky-600 hover:text-sky-700 flex items-center gap-1 font-semibold"
        >
          <span>Feature your tool here ($199/60d)</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Tool Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="rounded-3xl liquid-glass p-12 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-2xl mx-auto text-slate-400 shadow-sm">
            🔍
          </div>
          <h3 className="text-lg font-bold text-slate-900">No matching tools found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search query, clearing filters, or browsing by broader categories.
          </p>
          <button
            onClick={resetFilters}
            className="px-5 py-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-semibold transition-all shadow-sm"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  )
}
