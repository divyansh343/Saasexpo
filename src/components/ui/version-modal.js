'use client'
import { useState } from 'react'
import { Sparkles, Zap, ShieldCheck, Flame, Compass, X, ArrowRight, CheckCircle2 } from 'lucide-react'

export default function VersionModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden text-slate-900">
        {/* Ambient Glow background */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 p-2 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Badge & Title */}
        <div className="flex items-center gap-2 mb-4">
          <span className="badge-v2 px-3 py-1 text-xs rounded-full uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Version 2.5 Major Release
          </span>
          <span className="text-xs text-indigo-600 font-mono font-semibold">August 2026</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
          Welcome to <span className="gradient-text">SaasExpo 2.5</span> 🎉
        </h2>
        <p className="text-slate-600 text-sm sm:text-base mb-6">
          We have completely redesigned the UI engine, added instant tool matchmaking, dynamic filters, and enhanced discovery for 500+ AI & SaaS apps!
        </p>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 flex-shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">AI Tool Matchmaker</h4>
              <p className="text-xs text-slate-500 mt-0.5">Interactive quiz to instantly match you with top tools tailored to your goal.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="p-2 rounded-lg bg-purple-50 text-purple-600 flex-shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">Hot Pick Flames</h4>
              <p className="text-xs text-slate-500 mt-0.5">Real-time trending flame metrics & community star rating breakdown.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="p-2 rounded-lg bg-cyan-50 text-cyan-600 flex-shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">Multi-Tag Dynamic Filters</h4>
              <p className="text-xs text-slate-500 mt-0.5">Filter by Free, Freemium, Paid, Category & Task in real-time.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">Modern White Theme UI</h4>
              <p className="text-xs text-slate-500 mt-0.5">Crisp, clean white theme UI, glow accents, and responsive card views.</p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <div className="flex items-center gap-2 text-xs text-emerald-600 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> System status: All services operational
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-xl transition-all shadow-md shadow-indigo-600/20 flex items-center gap-2"
          >
            Explore Version 2.5 <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
