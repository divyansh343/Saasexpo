import Image from "next/image"
import Link from "next/link"
import { Send, Sparkles, ShieldCheck } from "lucide-react"

export default function PageFooter({ tools = [] }) {
  return (
    <div className="py-14 my-8 rounded-3xl bg-gradient-to-b from-slate-50 via-indigo-50/30 to-white border border-slate-200 p-6 sm:p-12 text-center relative overflow-hidden shadow-xl">
      {/* Background ambient blurs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Grid of featured logos */}
      <div className="flex items-center justify-center flex-wrap gap-3 max-w-3xl mx-auto mb-8">
        {tools.slice(0, 16).map((tool, index) => (
          <div
            key={index}
            className="w-12 h-12 rounded-xl bg-white border border-slate-200 p-2 flex items-center justify-center hover:scale-110 transition-transform shadow-xs"
            title={tool.title}
          >
            {tool.logo_url ? (
              <Image
                src={tool.logo_url}
                alt={tool.title}
                width={32}
                height={32}
                className="object-contain max-h-8"
              />
            ) : (
              <span className="text-xs font-bold text-indigo-600">{tool.title?.charAt(0) || 'AI'}</span>
            )}
          </div>
        ))}
      </div>

      <div className="max-w-2xl mx-auto space-y-4 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" />
          SaasExpo 2.5
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Discover Next-Gen Software <br />
          <span className="gradient-text">From a Source You Can Trust</span>
        </h2>

        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
          Explore over 500+ hand-curated AI & SaaS tools. Filter by pricing, verify builder authenticity, and launch your next big project with confidence.
        </p>

        <div className="pt-4 flex items-center justify-center gap-3">
          <Link
            href="https://tally.so/r/mRjZZQ"
            target="_blank"
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-indigo-600/20 hover:scale-105 transition-all"
          >
            <Send className="w-4 h-4" />
            Submit Your AI Tool ✨
          </Link>
        </div>
      </div>
    </div>
  )
}