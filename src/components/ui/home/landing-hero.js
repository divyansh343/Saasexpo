'use client'
import Link from "next/link"
import { ArrowRight, Sparkles, Search, Flame, Star, ShieldCheck, Zap, Layers, Lock, Globe } from "lucide-react"
import { Container } from '../containers'
import { useState } from 'react'
import { useSponsorModal } from '@/components/ui/sponsor-context'

export default function LandingHero({ searchQuery: externalQuery, setSearchQuery: externalSetQuery, onSearch }) {
  const [internalQuery, setInternalQuery] = useState('')
  const { openSponsorModal } = useSponsorModal()

  const searchQuery = externalQuery !== undefined ? externalQuery : internalQuery
  const setSearchQuery = externalSetQuery || setInternalQuery

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault()
    if (onSearch) {
      onSearch(searchQuery)
    } else {
      const el = document.getElementById('content')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleTagClick = (tag) => {
    setSearchQuery(tag)
    if (onSearch) {
      onSearch(tag)
    } else {
      const el = document.getElementById('content')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative overflow-hidden pt-12 pb-16 border-b border-slate-200/60">
      {/* Liquid Refraction Ambient Orbs (macOS / iOS style) */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[300px] bg-gradient-to-tr from-sky-400/20 via-indigo-300/15 to-transparent rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-10 right-1/4 w-[450px] h-[300px] bg-gradient-to-bl from-purple-400/15 via-pink-300/10 to-transparent rounded-full blur-[100px] pointer-events-none" />

      <Container>
        {/* Top iOS/macOS Frosted Pill Badge */}
        <div className="flex justify-center mb-8 relative z-10">
          <button
            onClick={openSponsorModal}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full liquid-pill hover:bg-white text-xs text-slate-700 hover:text-slate-900 transition-all shadow-sm group"
          >
            <span className="flex h-2 w-2 rounded-full bg-sky-500 animate-pulse" />
            <span className="font-semibold text-slate-900">⚡ Powered by SaaSExpo</span>
            <span className="hidden sm:inline text-slate-500">• Verified 60-Day Partner Tier ($199)</span>
            <ArrowRight className="w-3.5 h-3.5 text-sky-600 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Main Headline & Pitch */}
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.08]">
            Next-Gen Software. <br />
            <span className="gradient-text-blue">Engineered for Builders.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            Discover, compare, and implement high-yield AI generators, automation platforms, and developer tooling. Every listing independently tested and verified.
          </p>

          {/* macOS Spotlight Liquid Glass Search Bar */}
          <div className="max-w-2xl mx-auto pt-2">
            <form onSubmit={handleSearchSubmit} className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-sky-400/30 via-indigo-400/20 to-pink-400/30 rounded-full blur-md opacity-70 group-hover:opacity-100 transition duration-300 pointer-events-none" />
              <div className="relative flex items-center bg-white/85 backdrop-blur-2xl rounded-full border border-white/90 group-hover:border-sky-400/60 p-1.5 shadow-xl shadow-slate-200/50 transition-all">
                <Search className="w-5 h-5 text-slate-400 ml-4 flex-shrink-0" />
                <input
                  type="text"
                  name="search"
                  aria-label="Search verified software tools by keyword, stack, or workflow"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 500+ tools by keyword, stack, or workflow (e.g. Supabase, agents, video)..."
                  className="w-full bg-transparent px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Execute search"
                  className="px-6 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-xs flex-shrink-0 transition-all shadow-md shadow-sky-500/20 hover:scale-105"
                >
                  Explore
                </button>
              </div>
            </form>

            {/* Quick Tag Pills */}
            <div className="flex items-center justify-center flex-wrap gap-2 mt-4 text-xs">
              <span className="text-slate-400 text-[11px] font-medium mr-1">Trending:</span>
              {['AI Agents', 'Supabase', 'Copywriting', 'Design', 'Video Gen', 'Productivity'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleTagClick(tag)}
                  className="px-3 py-1 rounded-full liquid-pill text-slate-600 hover:text-slate-900 transition-all text-[11px] font-medium"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* iOS/macOS Liquid Bento Stats Row */}
          <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-3.5 max-w-3xl mx-auto text-left">
            <div className="p-4 rounded-2xl liquid-glass border border-white/90">
              <div className="flex items-center gap-1.5 text-sky-600 mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-[10px] uppercase font-mono font-bold tracking-wider">Zero Bloat</span>
              </div>
              <div className="text-xl font-bold text-slate-900">500+</div>
              <p className="text-[11px] text-slate-500 mt-0.5">Verified AI & SaaS Tools</p>
            </div>

            <div className="p-4 rounded-2xl liquid-glass border border-white/90">
              <div className="flex items-center gap-1.5 text-indigo-600 mb-1">
                <Globe className="w-4 h-4" />
                <span className="text-[10px] uppercase font-mono font-bold tracking-wider">Reach</span>
              </div>
              <div className="text-xl font-bold text-slate-900">120K+</div>
              <p className="text-[11px] text-slate-500 mt-0.5">Monthly Tech Founders</p>
            </div>

            <div className="p-4 rounded-2xl liquid-glass border border-white/90">
              <div className="flex items-center gap-1.5 text-amber-500 mb-1">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="text-[10px] uppercase font-mono font-bold tracking-wider">Satisfaction</span>
              </div>
              <div className="text-xl font-bold text-slate-900">4.9 / 5</div>
              <p className="text-[11px] text-slate-500 mt-0.5">Community Trust Score</p>
            </div>

            <div
              onClick={openSponsorModal}
              className="p-4 rounded-2xl bg-gradient-to-br from-sky-50/90 via-indigo-50/80 to-white/90 border border-sky-300/60 hover:border-sky-400 shadow-sm transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between text-sky-700 mb-1">
                <div className="flex items-center gap-1.5">
                  <Zap className="w-4 h-4 fill-sky-600 text-sky-600" />
                  <span className="text-[10px] uppercase font-mono font-bold tracking-wider">Sponsor</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="text-xl font-bold text-slate-900">$199 <span className="text-xs font-normal text-sky-600">/ 60d</span></div>
              <p className="text-[11px] text-slate-500 mt-0.5">Powered by SaaSExpo Tier</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
