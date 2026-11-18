'use client'
import Image from "next/image"
import Link from "next/link"
import { Send, Sparkles, ShieldCheck, Zap, ArrowRight } from "lucide-react"
import { useSponsorModal } from '@/components/ui/sponsor-context'

export default function PageFooter({ tools = [] }) {
  const { openSponsorModal } = useSponsorModal()

  return (
    <div className="py-16 my-10 rounded-3xl liquid-glass border border-white/95 p-6 sm:p-12 text-center relative overflow-hidden shadow-xl shadow-slate-200/50">
      {/* Background ambient blurs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-sky-400/15 via-indigo-300/10 to-pink-300/10 rounded-full blur-3xl pointer-events-none" />

      {/* Grid of featured logos */}
      <div className="flex items-center justify-center flex-wrap gap-2.5 max-w-3xl mx-auto mb-8 relative z-10">
        {tools.slice(0, 14).map((tool, index) => (
          <div
            key={index}
            className="w-11 h-11 rounded-2xl bg-white border border-white/90 p-2 flex items-center justify-center hover:scale-110 hover:border-sky-300 transition-all shadow-xs"
            title={tool.title}
          >
            {tool.logo_url ? (
              <Image
                src={tool.logo_url}
                alt={tool.title}
                width={28}
                height={28}
                className="object-contain max-h-7"
              />
            ) : (
              <span className="text-xs font-black text-sky-600">{tool.title?.charAt(0) || 'S'}</span>
            )}
          </div>
        ))}
      </div>

      <div className="max-w-2xl mx-auto space-y-4 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100/80 border border-sky-200 text-sky-800 text-xs font-semibold">
          <Zap className="w-3.5 h-3.5 fill-sky-600 text-sky-600" />
          The SaaS Growth Engine
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Power Your SaaS Brand <br />
          <span className="gradient-text-blue">With Guaranteed 60-Day Reach</span>
        </h2>

        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
          Join leading software platforms that leverage SaaSExpo for verified founder traffic, dofollow SEO domain equity, and newsletter spotlight.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={openSponsorModal}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(0,113,227,0.3)] hover:scale-105 transition-all"
          >
            <Zap className="w-4 h-4 fill-white" />
            <span>Get Powered for $199 (60 Days)</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <Link
            href="https://tally.so/r/mRjZZQ"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Submit tool for free listing"
            className="w-full sm:w-auto px-6 py-3.5 rounded-full liquid-pill text-slate-700 hover:text-slate-900 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
          >
            <Send className="w-4 h-4 text-slate-500" />
            <span>Submit Tool (Free)</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
