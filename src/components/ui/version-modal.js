'use client'
import { Sparkles, Zap, ShieldCheck, Flame, Compass, X, ArrowRight, CheckCircle2 } from 'lucide-react'

export default function VersionModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white/90 backdrop-blur-2xl border border-white/95 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden text-slate-900">
        {/* Ambient Glow background */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-sky-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-indigo-400/15 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-900 p-2 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Badge & Title */}
        <div className="flex items-center gap-2 mb-4">
          <span className="px-3 py-1 text-xs rounded-full uppercase tracking-wider bg-sky-100/80 border border-sky-200 text-sky-800 font-bold flex items-center gap-1.5 font-mono shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" /> Liquid Glass Release
          </span>
          <span className="text-xs text-sky-700 font-mono font-semibold">macOS Edition 2.5</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
          Engineered for <span className="gradient-text-blue">Precision & Reach</span>
        </h2>
        <p className="text-slate-600 text-xs sm:text-sm mb-6 leading-relaxed">
          Completely redesigned with luminous white liquid glass aesthetics, instant AI matchmaking, real-time filters, and the new <strong>Powered by SaaSExpo</strong> $199 partner ecosystem.
        </p>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <div className="flex items-start gap-3 p-3.5 rounded-2xl liquid-glass border border-white/90">
            <div className="p-2 rounded-xl bg-sky-100 text-sky-700 flex-shrink-0">
              <Zap className="w-4 h-4 fill-sky-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Powered by SaaSExpo ($199)</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">60-day verified partner spotlight with guaranteed founder reach.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-2xl liquid-glass border border-white/90">
            <div className="p-2 rounded-xl bg-amber-100 text-amber-700 flex-shrink-0">
              <Flame className="w-4 h-4 fill-orange-500 text-orange-500" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Hot Pick Flames</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Live trending community metrics and cryptographic trust badges.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-2xl liquid-glass border border-white/90">
            <div className="p-2 rounded-xl bg-indigo-100 text-indigo-700 flex-shrink-0">
              <Compass className="w-4 h-4 text-indigo-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Apple Liquid Glass Aesthetic</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Translucent acrylic surfaces, specular bevels, iOS/macOS refinement.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-2xl liquid-glass border border-white/90">
            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700 flex-shrink-0">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Zero-Clutter Matchmaker</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Select your stack goal and discover production-ready tools in seconds.</p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200/60">
          <div className="flex items-center gap-2 text-xs text-emerald-600 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> System verified: All systems nominal
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-xs rounded-full transition-all shadow-[0_4px_14px_rgba(0,113,227,0.3)] flex items-center gap-2"
          >
            <span>Enter Directory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
