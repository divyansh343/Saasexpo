'use client'
import React from 'react'
import { Zap, ShieldCheck, ArrowRight, TrendingUp, Sparkles, Star, Flame, ExternalLink, Globe } from 'lucide-react'
import { useSponsorModal } from '@/components/ui/sponsor-context'

export default function SponsorShowcase() {
  const { openSponsorModal } = useSponsorModal()

  return (
    <section className="my-12">
      {/* iOS/macOS Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100/80 border border-sky-200 text-sky-800 text-xs font-semibold mb-2">
            <Zap className="w-3.5 h-3.5 fill-sky-600 text-sky-600" />
            Spotlight Partner Tier
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Powered by <span className="gradient-text-blue">SaaSExpo</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
            High-converting 60-day verified placements engineered for software companies seeking founder-tier reach.
          </p>
        </div>

        <button
          onClick={openSponsorModal}
          className="self-start md:self-auto px-5 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-semibold flex items-center gap-2 shadow-[0_4px_14px_rgba(0,113,227,0.3)] transition-all hover:scale-105"
        >
          <span>Claim 60-Day Slot ($199)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* iOS/macOS 3-Column Liquid Bento Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Bento 1: Featured Partner Card in Liquid Glass */}
        <div className="lg:col-span-7 rounded-3xl liquid-glass p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between group">
          <div className="absolute top-0 right-0 w-72 h-72 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="powered-by-badge px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 fill-sky-600 text-sky-600" />
                OFFICIAL SPOTLIGHT PARTNER
              </span>
              <span className="text-xs font-mono text-sky-800 font-bold bg-sky-100/80 px-2.5 py-0.5 rounded-full border border-sky-200/80">
                ACTIVE 60-DAY SLOT
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 group-hover:text-sky-600 transition-colors">
              Supabase • The Open Source Firebase Alternative
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mb-6">
              Empowering next-gen SaaS creators with instant PostgreSQL databases, real-time subscriptions, authentication, and edge functions with zero devops overhead.
            </p>

            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="p-3.5 rounded-2xl bg-white/70 border border-white/90 shadow-xs">
                <div className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Monthly Reach</div>
                <div className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">14,200+</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/70 border border-white/90 shadow-xs">
                <div className="text-[10px] uppercase font-mono text-slate-500 font-semibold">CTR Average</div>
                <div className="text-base sm:text-lg font-bold text-sky-600 mt-0.5">8.4%</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/70 border border-white/90 shadow-xs">
                <div className="text-[10px] uppercase font-mono text-slate-500 font-semibold">Domain Rating</div>
                <div className="text-base sm:text-lg font-bold text-emerald-600 mt-0.5">DR 89</div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Globe className="w-3.5 h-3.5 text-sky-600" />
              <span>supabase.com</span>
            </div>
            <button
              onClick={openSponsorModal}
              className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1 group-hover:translate-x-1 transition-all"
            >
              <span>Feature Your Tool Like This</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bento 2: Why Brands Pay $199 for 60 Days */}
        <div className="lg:col-span-5 rounded-3xl liquid-glass p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                Partner Economics
              </span>
              <span className="text-xs font-bold text-emerald-700 font-mono bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                $3.31 / DAY
              </span>
            </div>

            <div className="text-3xl font-black text-slate-900">
              $199 <span className="text-sm font-normal text-slate-500">/ 60 Days Fixed</span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              No recurring hidden surprises. Direct fixed placement across the SaaSExpo directory for two months.
            </p>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-start gap-2.5 text-xs text-slate-700">
                <ShieldCheck className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                <span><strong>#1 Pinned Spot</strong> in directory and category search</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-700">
                <ShieldCheck className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                <span><strong>Dofollow Backlink</strong> with strong SEO equity</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-700">
                <ShieldCheck className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                <span><strong>Dedicated Feature</strong> in weekly builder dispatch</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-700">
                <ShieldCheck className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                <span><strong>500+ Verified Clicks</strong> guarantee or 100% refund</span>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <button
              onClick={openSponsorModal}
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(0,113,227,0.3)] transition-all hover:scale-[1.02]"
            >
              <Zap className="w-3.5 h-3.5 fill-white" />
              <span>Simulate & Book Your Card</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
