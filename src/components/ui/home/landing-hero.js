'use client'
import Link from "next/link"
import { ArrowRight, Sparkles, Search, Flame, Star, ShieldCheck, Zap, Layers } from "lucide-react"
import { Container } from '../containers'
import { useState } from 'react'

export default function LandingHero({ searchQuery: externalQuery, setSearchQuery: externalSetQuery, onSearch }) {
  const [internalQuery, setInternalQuery] = useState('')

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
    <section className="relative overflow-hidden pt-10 pb-12 gradient-bg-hero border-b border-slate-200/80">
      {/* Background ambient lighting blur elements */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-indigo-500/10 via-purple-500/10 to-pink-500/5 rounded-full blur-[120px] pointer-events-none" />

      <Container>
        {/* Top Banner / Notification */}
        <div className="flex justify-center mb-6">
          <Link
            href="https://bestopenjobs.com/"
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-indigo-200 text-xs text-indigo-700 hover:text-indigo-900 hover:border-indigo-400 transition-all shadow-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-slate-900">Version 2.5 Released</span>
            <span className="hidden sm:inline text-slate-500">• Discover 500+ Top AI & SaaS Tools</span>
            <ArrowRight className="w-3.5 h-3.5 text-indigo-600" />
          </Link>
        </div>

        {/* Main Headline & Pitch */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            The Ultimate <span className="gradient-text">AI & SaaS Nexus</span> for Modern Builders
          </h1>
          <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            Discover, compare, and implement the most powerful AI generators, automation platforms, and SaaS products built for creators & startups.
          </p>



          {/* Quick Tag Shortcuts */}
          <div className="flex items-center justify-center flex-wrap gap-2 text-xs text-slate-500 pt-2">
            <span className="font-medium text-slate-400">Popular:</span>
            {['Image Generator', 'AI Copywriter', 'No-Code SaaS', 'Video AI', 'SEO Tools'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagClick(tag)}
                className="px-2.5 py-1 rounded-lg bg-white/90 hover:bg-indigo-50 border border-slate-200 text-slate-700 hover:text-indigo-600 transition-colors shadow-xs cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Live Stats Counters Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto pt-6 border-t border-slate-200/80 mt-8">
            <div className="p-3.5 rounded-2xl bg-white/80 border border-slate-200/80 shadow-xs">
              <div className="text-xl sm:text-2xl font-extrabold text-slate-900 gradient-text">500+</div>
              <div className="text-xs text-slate-500 font-medium">Curated AI Tools</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/80 border border-slate-200/80 shadow-xs">
              <div className="text-xl sm:text-2xl font-extrabold text-purple-600">48+</div>
              <div className="text-xs text-slate-500 font-medium">Categories</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/80 border border-slate-200/80 shadow-xs">
              <div className="text-xl sm:text-2xl font-extrabold text-pink-600">100k+</div>
              <div className="text-xs text-slate-500 font-medium">Monthly Searches</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/80 border border-slate-200/80 shadow-xs">
              <div className="text-xl sm:text-2xl font-extrabold text-emerald-600 flex items-center justify-center gap-1">
                4.9 <Star className="w-4 h-4 fill-emerald-500 text-emerald-500" />
              </div>
              <div className="text-xs text-slate-500 font-medium">Community Rating</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
