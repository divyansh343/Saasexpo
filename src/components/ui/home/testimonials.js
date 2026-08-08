'use client'

import { useEffect, useRef } from "react"
import { Star, MessageSquare, ShieldCheck, Sparkles } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Alex Chen",
    role: "Founder, PixelDeck",
    quote: "SaasExpo 2.5 helped us get 1,200+ signups in our first week. The builder community exposure is unmatched.",
  },
  {
    id: 2,
    name: "Maria Lopez",
    role: "Growth Marketer, LaunchKit",
    quote: "The AI Matchmaker Wizard feature brought us ultra targeted users. Best launch platform for early stage SaaS.",
  },
  {
    id: 3,
    name: "Jordan Malik",
    role: "Indie Hacker",
    quote: "As a solo founder, this directory has been my go-to for traction and honest community feedback.",
  },
  {
    id: 4,
    name: "Elena Petrova",
    role: "Product Designer, Remotify",
    quote: "Listing on SaasExpo felt like Product Hunt on steroids. Super clean UI, high CTR, and great conversion.",
  },
  {
    id: 5,
    name: "Ravi Patel",
    role: "Developer, AIForms",
    quote: "Consistent traffic and verified paying subscribers ever since we got featured. 10/10 experience!",
  },
  {
    id: 6,
    name: "Jessica Moore",
    role: "Community Manager, Stackly",
    quote: "Love the v2.5 multi-tag search filters. Makes finding niche AI writing and design tools effortless.",
  },
]

export function TestimonialSection() {
  const scrollRef1 = useRef(null)

  useEffect(() => {
    const scrollContainer = scrollRef1.current
    if (!scrollContainer) return

    const scrollWidth = scrollContainer.scrollWidth / 2

    const scroll = () => {
      if (scrollContainer.scrollLeft >= scrollWidth) {
        scrollContainer.scrollLeft = 0
      } else {
        scrollContainer.scrollLeft += 0.8
      }
    }

    const scrollInterval = setInterval(scroll, 20)
    return () => clearInterval(scrollInterval)
  }, [])

  return (
    <section className="py-14 border-t border-slate-200/80">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold mb-2">
          <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
          Community Wall of Love
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Loved by 10,000+ Founders & Creators
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Here is what builders and SaaS teams say about discovering tools on SaasExpo v2.5.
        </p>
      </div>

      {/* Marquee Row */}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

        <div
          ref={scrollRef1}
          className="flex gap-4 overflow-x-auto scrollbar-hide py-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {testimonials.concat(testimonials).map((t, idx) => (
            <div
              key={`${t.id}-${idx}`}
              className="glass-card p-5 rounded-2xl border border-slate-200 hover:border-indigo-300 w-[290px] sm:w-[360px] flex-shrink-0 flex flex-col justify-between bg-white shadow-xs"
            >
              <div>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                    {t.name} <ShieldCheck className="w-3.5 h-3.5 text-cyan-600" />
                  </h4>
                  <p className="text-[11px] text-slate-500">{t.role}</p>
                </div>
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Verified User
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}