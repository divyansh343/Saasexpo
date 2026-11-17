'use client'
import React, { useState, useEffect } from 'react'
import {
  X,
  Zap,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Flame,
  Star,
  ExternalLink,
  Lock,
  Globe,
  Mail,
  Copy,
  Check
} from 'lucide-react'

export default function SponsorModal({ isOpen, onClose }) {
  const [toolName, setToolName] = useState('MySaaS AI')
  const [tagline, setTagline] = useState('Autonomous multi-agent workflows for modern development teams.')
  const [websiteUrl, setWebsiteUrl] = useState('https://mysaas.ai')
  const [pricingType, setPricingType] = useState('freemium')
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleBooking = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 900)
  }

  const cleanDomain = () => {
    try {
      return new URL(websiteUrl.startsWith('http') ? websiteUrl : `https://${websiteUrl}`).hostname.replace('www.', '')
    } catch {
      return 'mysaas.ai'
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* iOS/macOS Frosted Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/30 backdrop-blur-md transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* White Liquid Glass Modal Dialog */}
      <div className="relative w-full max-w-4xl my-auto bg-white/90 backdrop-blur-2xl border border-white/95 rounded-3xl shadow-2xl overflow-hidden z-10 transition-all text-slate-900">
        {/* Glow ambient header */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-28 bg-gradient-to-r from-sky-400/20 via-indigo-400/15 to-pink-400/20 blur-3xl pointer-events-none" />

        {/* Top bar with Close button */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200/60 relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
              <Zap className="w-3.5 h-3.5 fill-sky-600 text-sky-600" />
            </div>
            <span className="text-xs font-semibold tracking-wider uppercase text-sky-800">
              Official Brand Partner Program
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
          {!isSubmitted ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Form & Pitch */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold mb-3">
                    <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                    Fixed Tier: $199 for 60 Days Spotlight
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
                    Get <span className="gradient-text-blue">Powered by SaaSExpo</span>
                  </h2>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    Place your brand directly in front of 120,000+ monthly AI founders, developers, and tech buyers with the highest-converting verified partner placement.
                  </p>
                </div>

                {/* 5 Core Deliverables */}
                <div className="p-4 rounded-2xl liquid-glass border border-white/95 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                    What’s Included in the 60-Day Partner Tier:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                      <span><strong>#1 Pinned Spotlight</strong> on Home & Directory</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                      <span><strong>Powered by SaaSExpo</strong> Holographic Badge</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                      <span><strong>Permanent High-DR</strong> Dofollow SEO Backlink</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                      <span><strong>Dedicated Newsletter Blast</strong> to 12.5K Builders</span>
                    </li>
                    <li className="flex items-start gap-2 sm:col-span-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                      <span><strong>Live Analytics Dashboard</strong> with real-time CTR & click tracking</span>
                    </li>
                  </ul>
                </div>

                {/* Interactive Simulator Form */}
                <form onSubmit={handleBooking} className="space-y-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-700 flex items-center justify-between">
                    <span>Live Simulator Inputs</span>
                    <span className="text-slate-400 font-normal">Updates preview in real-time</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Tool or Brand Name
                      </label>
                      <input
                        type="text"
                        value={toolName}
                        onChange={(e) => setToolName(e.target.value)}
                        required
                        placeholder="e.g. ChatEngine AI"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Website URL
                      </label>
                      <input
                        type="url"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        required
                        placeholder="https://..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      One-line Pitch (Headline)
                    </label>
                    <input
                      type="text"
                      value={tagline}
                      onChange={(e) => setTagline(e.target.value)}
                      required
                      placeholder="e.g. Autonomous AI workflows for growth teams"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Pricing Model
                      </label>
                      <select
                        value={pricingType}
                        onChange={(e) => setPricingType(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition-all"
                      >
                        <option value="freemium">Freemium</option>
                        <option value="free">Free</option>
                        <option value="paid">Paid / Pro</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Your Work Email (for receipt & stats)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="founder@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition-all"
                      />
                    </div>
                  </div>

                  {/* Submission CTA */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(0,113,227,0.35)] transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Reserving Slot...</span>
                      ) : (
                        <>
                          <Lock className="w-4 h-4" />
                          <span>Lock in 60 Days — $199 Total</span>
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-slate-500 text-center mt-2 flex items-center justify-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      100% money-back guarantee if less than 500 verified founder clicks delivered.
                    </p>
                  </div>
                </form>
              </div>

              {/* Right Column: Live Liquid Glass Card Preview */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Live Liquid Glass Preview
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      Live Simulation
                    </span>
                  </div>

                  {/* Simulated White Liquid Glass Card */}
                  <div className="relative rounded-3xl liquid-glass border border-sky-300/60 p-5 shadow-xl shadow-sky-500/10 transition-all">
                    {/* Glowing Top holographic ribbon */}
                    <div className="mb-4 flex items-center justify-between">
                      <div className="powered-by-badge px-3 py-1 rounded-full text-[11px] font-bold tracking-wide flex items-center gap-1.5">
                        <Zap className="w-3 h-3 fill-sky-600 text-sky-600" />
                        <span>POWERED BY SAASEXPO</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase liquid-pill text-slate-700">
                        {pricingType}
                      </span>
                    </div>

                    {/* Logo & Title */}
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-xl font-extrabold text-sky-600 flex-shrink-0 shadow-sm">
                        {toolName.charAt(0) || 'S'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-base font-bold text-slate-900 truncate">
                            {toolName || 'Your Brand'}
                          </h3>
                          <ShieldCheck className="w-4 h-4 text-sky-600 flex-shrink-0" />
                        </div>
                        <p className="text-[11px] text-sky-600 font-mono mt-0.5 flex items-center gap-1">
                          <Globe className="w-3 h-3" />
                          {cleanDomain()}
                        </p>
                      </div>
                    </div>

                    {/* Pitch Description */}
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                      {tagline || 'Autonomous AI workflows and software automation built for next-generation founders.'}
                    </p>

                    {/* Stats & Trust Row */}
                    <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 text-orange-600 font-semibold">
                          <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
                          <span>840+</span>
                        </div>
                        <div className="flex items-center gap-1 text-amber-500 font-semibold">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>5.0</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-xs font-semibold text-sky-600">
                        <span>Visit Site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* 60-Day Pin Badge */}
                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                      <span>PLACEMENT: TOP HERO PIN</span>
                      <span className="text-sky-600 font-bold">60 DAYS ACTIVE</span>
                    </div>
                  </div>
                </div>

                {/* Social Proof / ROI Quote */}
                <div className="mt-6 p-4 rounded-2xl liquid-glass border border-white/90 text-xs space-y-2">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 italic text-[11px] leading-relaxed">
                    “The $199 Powered by SaaSExpo sponsorship was our highest ROI acquisition channel last quarter. Drove 1,420 high-intent clicks and 84 paying customers.”
                  </p>
                  <p className="text-[10px] text-slate-500 font-semibold">
                    — Marcus V., Founder of VectorFlow
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* Confirmation Screen */
            <div className="text-center py-10 space-y-5 max-w-lg mx-auto animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center mx-auto shadow-md shadow-sky-500/20">
                <Check className="w-8 h-8 text-sky-600" />
              </div>

              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-50 border border-emerald-200 text-emerald-700">
                  Slot Reserved Successfully
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Welcome, {toolName}!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Your 60-day <strong>Powered by SaaSExpo</strong> sponsorship ($199) reservation is locked in. We have sent the confirmation & payment invoice to <strong>{email}</strong>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-left space-y-2 font-mono">
                <div className="flex justify-between text-slate-500">
                  <span>RESERVATION ID:</span>
                  <span className="text-sky-700 font-bold">SE-60D-9948</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>TIER:</span>
                  <span className="text-slate-900">Powered by SaaSExpo (60 Days)</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>TOTAL:</span>
                  <span className="text-emerald-600 font-bold">$199.00 USD</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-xs shadow-md shadow-sky-500/20 transition-all"
                >
                  Return to Directory
                </button>
                <a
                  href={`mailto:support@saasexpo.org?subject=Sponsorship%20Activation%20-%20${encodeURIComponent(toolName)}`}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-full liquid-pill text-slate-700 hover:text-slate-900 text-xs font-semibold"
                >
                  Contact Concierge
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
