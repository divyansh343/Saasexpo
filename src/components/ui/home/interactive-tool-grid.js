'use client'
import { useState } from 'react'
import { Search, Sparkles, Filter, CheckCircle2, Flame, RefreshCw, Star, Layers, ArrowRight } from 'lucide-react'
import ToolCard from '@/components/tools/toolcard'
import Link from 'next/link'

export default function InteractiveToolGrid({
  initialTools = [],
  categories = [],
  searchQuery: externalSearchQuery,
  setSearchQuery: externalSetSearchQuery
}) {
  const [internalSearchQuery, setInternalSearchQuery] = useState('')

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

  return (
    <div className="space-y-6">
      {/* Filter Toolbar */}
      <div className="glass-card p-4 sm:p-5 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-md bg-white">
        {/* Left: Search input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter tools by title, tags or description..."
            className="w-full bg-white text-slate-900 placeholder-slate-400 text-xs sm:text-sm pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700"
            >
              Clear
            </button>
          )}
        </div>

        {/* Right: Selectors & Toggles */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-white text-slate-800 border border-slate-200 px-3 py-2 rounded-xl focus:outline-none focus:border-indigo-500 font-medium shadow-xs"
          >
            <option value="all">All Categories ({categories.length})</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>

          {/* Pricing Selector */}
          <select
            value={selectedPricing}
            onChange={(e) => setSelectedPricing(e.target.value)}
            className="bg-white text-slate-800 border border-slate-200 px-3 py-2 rounded-xl focus:outline-none focus:border-indigo-500 font-medium shadow-xs"
          >
            <option value="all">All Pricing</option>
            <option value="free">Free Only</option>
            <option value="freemium">Freemium</option>
            <option value="paid">Paid</option>
          </select>

          {/* Sort selector */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white text-slate-800 border border-slate-200 px-3 py-2 rounded-xl focus:outline-none focus:border-indigo-500 font-medium shadow-xs"
          >
            <option value="newest">🔥 Newest Tools</option>
            <option value="flames">⚡ Most Flames</option>
            <option value="rating">⭐ Highest Rated</option>
          </select>

          {/* Verified Toggle */}
          <button
            onClick={() => setVerifiedOnly(!verifiedOnly)}
            className={`px-3 py-2 rounded-xl border font-semibold flex items-center gap-1.5 transition-all ${
              verifiedOnly
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <CheckCircle2 className={`w-3.5 h-3.5 ${verifiedOnly ? 'text-indigo-200' : 'text-slate-400'}`} />
            Verified
          </button>
        </div>
      </div>

      {/* Active Filter Chips */}
      {(selectedCategory !== 'all' || selectedPricing !== 'all' || verifiedOnly || searchQuery) && (
        <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500">
          <span>Active filters:</span>
          {searchQuery && (
            <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1">
              Search: "{searchQuery}"
            </span>
          )}
          {selectedCategory !== 'all' && (
            <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 border border-purple-200">
              Category Selected
            </span>
          )}
          {selectedPricing !== 'all' && (
            <span className="px-2.5 py-1 rounded-lg bg-pink-50 text-pink-700 border border-pink-200 uppercase">
              {selectedPricing}
            </span>
          )}
          {verifiedOnly && (
            <span className="px-2.5 py-1 rounded-lg bg-cyan-50 text-cyan-700 border border-cyan-200">
              Verified Only
            </span>
          )}
          <button
            onClick={() => {
              setSearchQuery('')
              setSelectedCategory('all')
              setSelectedPricing('all')
              setVerifiedOnly(false)
            }}
            className="text-indigo-600 hover:text-indigo-800 underline ml-2"
          >
            Reset All
          </button>
        </div>
      )}

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
        <span>Showing <strong className="text-slate-900">{filteredTools.length}</strong> AI & SaaS Tools</span>
        <span className="flex items-center gap-1 text-indigo-600 font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" /> v2.5 Live Index
        </span>
      </div>

      {/* Tool Cards Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} category={tool.categories} />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center bg-white rounded-3xl border border-slate-200 shadow-sm">
          <div className="text-4xl mb-3">🔍</div>
          <h4 className="text-lg font-bold text-slate-900">No tools found matching your criteria</h4>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Try adjusting your search query or clear filters to discover more SaaS products.
          </p>
          <button
            onClick={() => {
              setSearchQuery('')
              setSelectedCategory('all')
              setSelectedPricing('all')
              setVerifiedOnly(false)
            }}
            className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-xs"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  )
}
