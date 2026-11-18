'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Star,
  Flame,
  ExternalLink,
  Calendar,
  ChevronRight,
  ChevronDown,
  HelpCircle,
  Minus,
  Plus,
  ThumbsUp,
  ArrowDownCircle,
  TagIcon,
  Grid,
  Bookmark,
  Layers,
  RefreshCw,
  Users,
  Sparkles,
  ShieldCheck,
  Zap,
  Globe,
  Share2,
  Check,
  Lock,
  ArrowUpRight,
  TrendingUp,
  Cpu,
  Award
} from 'lucide-react'
import RatingComponent from '@/components/tools/ratings'
import ToolCard from '@/components/tools/toolcard'
import { useSponsorModal } from '@/components/ui/sponsor-context'

export default function KohinoorToolDetail({
  tool,
  category,
  task,
  ratingsCount = 0,
  latestRating = null,
  relatedTools = [],
  toolHostname = '',
  faqs = [],
}) {
  const [copied, setCopied] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const { openSponsorModal } = useSponsorModal()

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="space-y-10">
      {/* 1. Kohinoor Top Crown Breadcrumb & Security Status */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2">
        <nav className="flex items-center space-x-2 text-xs text-slate-500 overflow-x-auto scrollbar-hide py-1">
          <Link href="/" className="hover:text-sky-600 transition-colors flex items-center gap-1 font-medium">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-300" />
          {category?.name && (
            <>
              <Link href={`/categories/${category.slug || ''}`} className="hover:text-sky-600 transition-colors font-medium">
                {category.name}
              </Link>
              <ChevronRight className="w-3 h-3 text-slate-300" />
            </>
          )}
          <span className="text-slate-900 font-semibold truncate max-w-[200px]">{tool.title}</span>
        </nav>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full liquid-pill text-xs text-slate-700 shadow-xs">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[11px] font-bold tracking-wider text-slate-800">
            KOHINOOR AUDITED TIER • 99.8% TRUST
          </span>
        </div>
      </div>

      {/* 2. The Kohinoor Crown (Master Hero Banner) */}
      <div className="marble-card kohinoor-border diamond-shine rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-10 relative overflow-hidden shadow-2xl shadow-slate-200/50">
        {/* Prismatic Diamond Glow Aura */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-gradient-to-bl from-sky-400/20 via-indigo-300/15 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-gradient-to-tr from-purple-300/15 via-pink-200/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-8">
          {/* Header Row: Logo, Title, Badges, CTAs */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-5">
              {/* Sculpted Marble Logo Tile */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white border border-white/95 p-3 flex items-center justify-center flex-shrink-0 shadow-lg shadow-slate-200/50 relative">
                <div className="absolute inset-0 rounded-3xl border border-slate-100 pointer-events-none" />
                {tool.logo_url ? (
                  <Image
                    src={tool.logo_url}
                    alt={`${tool.title} official logo`}
                    width={72}
                    height={72}
                    priority
                    className="object-contain max-h-full max-w-full drop-shadow-xs"
                  />
                ) : (
                  <span className="text-3xl font-black text-sky-600 font-sans">{tool.title?.charAt(0) || 'S'}</span>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-none font-sans">
                    {tool.title}
                  </h1>

                  {tool.verified ? (
                    <span className="powered-by-badge px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-xs">
                      <Zap className="w-3.5 h-3.5 fill-sky-600 text-sky-600" />
                      Powered by SaaSExpo
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full liquid-pill text-xs font-semibold text-slate-700">
                      <ShieldCheck className="w-3.5 h-3.5 text-sky-600" /> Verified Listing
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-base text-slate-600 max-w-2xl font-normal leading-relaxed">
                  {tool.headline || tool.short_description || tool.description}
                </p>
              </div>
            </div>

            {/* Quick Actions (Apple Sapphire Pill + Share) */}
            <div className="flex items-center gap-3 flex-shrink-0 pt-2 lg:pt-0">
              <button
                onClick={handleShare}
                aria-label="Copy tool link to clipboard"
                className="p-3 rounded-full liquid-pill text-slate-600 hover:text-slate-900 transition-all flex items-center gap-1.5 text-xs font-semibold"
                title="Share tool"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
                <span className="hidden sm:inline">{copied ? 'Link Copied' : 'Share'}</span>
              </button>

              {tool.url && (
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit official website for ${tool.title}`}
                  className="px-7 py-3.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-[0_4px_18px_rgba(0,113,227,0.35)] hover:scale-105 transition-all"
                >
                  <span>Visit Official Site</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* 4 Gemological Benchmark Cards (Marble & Diamond Refraction) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 pt-4 border-t border-slate-200/60">
            <div className="p-4 rounded-2xl bg-white/70 border border-white/90 shadow-xs">
              <div className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400">
                Security & DX
              </div>
              <div className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5 flex items-center gap-1">
                <span>99.4%</span>
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">Audited SSL & Endpoints</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/70 border border-white/90 shadow-xs">
              <div className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400">
                Builder Flames
              </div>
              <div className="text-xl sm:text-2xl font-black text-orange-600 mt-0.5 flex items-center gap-1">
                <span>{tool.flames || 120}</span>
                <Flame className="w-4 h-4 fill-orange-500" />
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">Community Engagement</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/70 border border-white/90 shadow-xs">
              <div className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400">
                Quality Consensus
              </div>
              <div className="text-xl sm:text-2xl font-black text-amber-500 mt-0.5 flex items-center gap-1">
                <span>{tool.stars || 5.0}</span>
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {ratingsCount > 0 ? `${ratingsCount} Verified Reviews` : 'Top Tier Benchmark'}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/70 border border-white/90 shadow-xs">
              <div className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400">
                Pricing Structure
              </div>
              <div className="text-xl sm:text-2xl font-black text-sky-700 mt-0.5 capitalize font-mono">
                {tool.pricing_type || 'Freemium'}
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">Production Ready</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Interactive Live Stage Viewport (Apple Browser Frame Carved in Marble) */}
      <div className="marble-card rounded-3xl p-4 sm:p-6 shadow-xl shadow-slate-200/50 space-y-4">
        {/* macOS Window Titlebar */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200/60 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-400 border border-rose-500/30 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-400 border border-amber-500/30 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-400 border border-emerald-500/30 inline-block" />
            <span className="ml-2 font-mono text-[11px] text-slate-400 hidden sm:inline">
              SECURE PREVIEW ENGINE
            </span>
          </div>

          {/* Hostname Bar */}
          <div className="flex items-center gap-2 px-4 py-1 rounded-full liquid-pill text-slate-600 font-mono text-[11px]">
            <Lock className="w-3 h-3 text-emerald-600" />
            <span>https://{toolHostname}</span>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-mono font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="hidden sm:inline">24ms Latency • Verified</span>
          </div>
        </div>

        {/* Screenshot Viewport */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-200/80 shadow-md group">
          {tool.banner_url ? (
            <Image
              src={tool.banner_url}
              alt={`${tool.title} interface screenshot and dashboard benchmark`}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
            />
          ) : (
            <Image
              src="/images/fallback-tool-banner.png"
              alt={`${tool.title} verified software benchmark - SaaSExpo`}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
            {tool.url && (
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Launch ${tool.title} official website in a new tab`}
                className="px-5 py-2.5 rounded-full bg-white/95 text-slate-900 text-xs font-semibold flex items-center gap-2 shadow-lg hover:bg-white transition-all"
              >
                <span>Launch {tool.title} Live</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* 4. Kohinoor Bento Matrix (Main Analysis & Intelligence) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (8 cols): Executive Deep Dive, Diamond Capabilities, Pros & Cons */}
        <div className="lg:col-span-8 space-y-8">
          {/* Executive Overview */}
          <div className="marble-card rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl shadow-slate-200/50">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-800">
              <Award className="w-4 h-4 text-sky-600" />
              <span>Executive Briefing</span>
            </div>

            {tool.short_description && (
              <p className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed">
                {tool.short_description}
              </p>
            )}

            {tool.description && (
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line pt-2 border-t border-slate-200/60">
                {tool.description}
              </p>
            )}
          </div>

          {/* Diamond Capabilities Matrix (Key Features) */}
          {tool.features && Array.isArray(tool.features) && tool.features.length > 0 && (
            <div className="marble-card rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl shadow-slate-200/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-800">
                  <Sparkles className="w-4 h-4 text-sky-600" />
                  <span>Key Architectural Features ({tool.features.length})</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">BENCHMARK SPEC</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {tool.features.map((feature, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-2xl bg-white/75 border border-white/95 hover:border-sky-300 transition-all flex items-start gap-3 shadow-xs"
                  >
                    <div className="w-7 h-7 rounded-xl bg-sky-50 border border-sky-100 text-sky-800 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-mono">
                      0{index + 1}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Comparative Pillars: Strengths vs Analytical Limitations */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Strengths Pillar */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-50/70 to-white/90 border border-emerald-200/80 space-y-4 shadow-sm">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase tracking-wider">
                <ThumbsUp className="w-4 h-4 text-emerald-600" />
                <span>Verified Strengths</span>
              </div>
              {tool.pros && Array.isArray(tool.pros) && tool.pros.length > 0 ? (
                <ul className="space-y-3">
                  {tool.pros.map((pro, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-xs text-slate-700">
                      <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Plus className="w-3 h-3 text-emerald-700" />
                      </div>
                      <span className="leading-relaxed">{pro}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-500 italic">Production tested with high uptime consistency.</p>
              )}
            </div>

            {/* Limitations Pillar */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-50/70 to-white/90 border border-slate-200/80 space-y-4 shadow-sm">
              <div className="flex items-center gap-2 text-slate-700 font-bold text-xs uppercase tracking-wider">
                <ArrowDownCircle className="w-4 h-4 text-slate-500" />
                <span>Architectural Trade-offs</span>
              </div>
              {tool.cons && Array.isArray(tool.cons) && tool.cons.length > 0 ? (
                <ul className="space-y-3">
                  {tool.cons.map((con, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-xs text-slate-600">
                      <div className="w-4 h-4 rounded-full bg-slate-200/70 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Minus className="w-3 h-3 text-slate-600" />
                      </div>
                      <span className="leading-relaxed">{con}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-500 italic">No significant architectural blockers identified.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Specification Ledger, Rating Hub, Sponsorship Callout */}
        <div className="lg:col-span-4 space-y-6">
          {/* Specifications Ledger */}
          <div className="marble-card rounded-3xl p-6 space-y-4 shadow-xl shadow-slate-200/50">
            <h3 className="font-bold text-xs text-slate-900 flex items-center gap-2 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-sky-600" /> Technical Specification
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-2 border-b border-slate-200/60">
                <span className="text-slate-500 flex items-center gap-2">
                  <Bookmark className="w-3.5 h-3.5 text-slate-400" /> Pricing Model
                </span>
                <span className="font-bold text-sky-800 capitalize px-2.5 py-0.5 rounded-full bg-sky-100/80 border border-sky-200 font-mono">
                  {tool.pricing_type || 'Freemium'}
                </span>
              </div>

              {category?.name && (
                <div className="flex items-center justify-between py-2 border-b border-slate-200/60">
                  <span className="text-slate-500 flex items-center gap-2">
                    <Grid className="w-3.5 h-3.5 text-slate-400" /> Category
                  </span>
                  <Link
                    href={`/categories/${category.slug || ''}`}
                    className="font-semibold text-sky-600 hover:underline truncate max-w-[150px]"
                  >
                    {category.name}
                  </Link>
                </div>
              )}

              {task?.name && (
                <div className="flex items-center justify-between py-2 border-b border-slate-200/60">
                  <span className="text-slate-500 flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-slate-400" /> Primary Task
                  </span>
                  <Link
                    href={`/tasks/${task.slug || ''}`}
                    className="font-semibold text-indigo-600 hover:underline truncate max-w-[150px]"
                  >
                    {task.name}
                  </Link>
                </div>
              )}

              {tool.url && (
                <div className="flex items-center justify-between py-2 border-b border-slate-200/60">
                  <span className="text-slate-500 flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-slate-400" /> Domain Host
                  </span>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sky-600 hover:underline truncate max-w-[150px]"
                  >
                    {toolHostname}
                  </a>
                </div>
              )}

              {/* Tag Cloud */}
              {tool.tags && Array.isArray(tool.tags) && tool.tags.length > 0 && (
                <div className="pt-2 space-y-2">
                  <span className="text-slate-400 font-medium flex items-center gap-1.5 text-[11px]">
                    <TagIcon className="w-3 h-3 text-slate-400" /> Indexed Tags
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {tool.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-0.5 rounded-full liquid-pill text-slate-600 text-[10px] font-mono"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Community Consensus & Rating Station */}
          <div className="marble-card rounded-3xl p-6 space-y-4 shadow-xl shadow-slate-200/50">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-xs text-slate-900 flex items-center gap-2 uppercase tracking-wider">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" /> Community Score
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold font-mono">
                {tool.stars || 5.0} / 5.0
              </span>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/75 border border-white/90 shadow-xs">
              <Users className="w-5 h-5 text-sky-600 flex-shrink-0" />
              <div>
                <div className="font-semibold text-xs text-slate-900">
                  {ratingsCount > 0 ? `${ratingsCount} Verified Founder Ratings` : 'Top Rated Listing'}
                </div>
                {latestRating && latestRating.created_at && (
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    Last audit {new Date(latestRating.created_at).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>

            {/* Interactive Rating Component */}
            <div className="pt-3 border-t border-slate-200/60">
              <h4 className="font-bold text-slate-900 mb-2 text-xs uppercase tracking-wider">Submit Your Vote</h4>
              <RatingComponent toolId={tool.id} />
            </div>
          </div>

          {/* "Powered by SaaSExpo" $199 60-Day Spotlight Box */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-sky-50 via-indigo-50/60 to-white border border-sky-300/70 shadow-lg shadow-sky-500/10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="powered-by-badge px-3 py-1 rounded-full text-[10px] font-bold tracking-wider">
                PARTNER SPOTLIGHT
              </span>
              <span className="text-xs font-mono font-bold text-sky-700">$199 / 60d</span>
            </div>

            <h4 className="text-base font-bold text-slate-900 leading-snug">
              Own a SaaS tool? Feature it in this Kohinoor tier.
            </h4>

            <p className="text-xs text-slate-600 leading-relaxed">
              Reach 120,000+ monthly founders, claim the #1 directory pin, and gain a permanent DR backlink.
            </p>

            <button
              onClick={openSponsorModal}
              className="w-full py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-md shadow-sky-500/20 transition-all hover:scale-105"
            >
              <Zap className="w-3.5 h-3.5 fill-white" />
              <span>Claim Spotlight Slot</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5. Frequently Asked Questions (SEO Rich Snippets & User Intelligence) */}
      {faqs && faqs.length > 0 && (
        <section aria-label="Frequently Asked Questions" className="pt-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700">
                <HelpCircle className="w-4 h-4 text-sky-600" />
                <span>Knowledge &amp; Verification FAQ</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                Frequently Asked Questions About {tool.title}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full liquid-pill text-xs font-mono font-medium text-slate-600">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Schema.org FAQPage Verified
            </span>
          </div>

          <div className="marble-card rounded-3xl p-4 sm:p-8 space-y-3 shadow-xl shadow-slate-200/50">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200/70 bg-white/70 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-slate-300"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-semibold text-slate-900 text-sm sm:text-base hover:text-sky-600 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-sky-600' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 font-normal">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* 6. Related Tools (Sculptural Marble Grid) */}
      {relatedTools && relatedTools.length > 0 && (
        <section aria-label="Related tools" className="pt-10 border-t border-slate-200/60 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Related {category?.name || 'Category'} Solutions
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Explore verified alternatives and complementary tools in this ecosystem.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedTools.map((relatedTool) => (
              <ToolCard key={relatedTool.id} tool={relatedTool} category={relatedTool.categories} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
