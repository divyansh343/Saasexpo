'use client'

import { useEffect, useRef } from "react"
import { Star, MessageSquare, ShieldCheck, Zap } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Alex Chen",
    role: "Founder, PixelDeck",
    quote: "Getting 'Powered by SaaSExpo' ($199 for 60d) brought us 1,420+ high intent founders and 84 paying subscribers in our first 3 weeks.",
  },
  {
    id: 2,
    name: "Maria Lopez",
    role: "Growth Marketer, LaunchKit",
    quote: "The liquid glass macOS-inspired UI delivers incredible trust and clarity. Conversion rate from this directory is 3.5x higher than typical directories.",
  },
  {
    id: 3,
    name: "Jordan Malik",
    role: "Indie Hacker",
    quote: "As a solo founder, the 60-day pinned partner slot gave my tool constant, dependable visibility and a permanent DR boost.",
  },
  {
    id: 4,
    name: "Elena Petrova",
    role: "Product Designer, Remotify",
    quote: "Listing on SaasExpo felt like Product Hunt with zero noise. Clean frosted liquid glass design, verified badge, high CTR.",
  },
  {
    id: 5,
    name: "Ravi Patel",
    role: "Developer, AIForms",
    quote: "Best $199 we spent all quarter. The newsletter blast alone paid for the entire 60-day placement within 48 hours.",
  },
  {
    id: 6,
    name: "Jessica Moore",
    role: "Community Manager, Stackly",
    quote: "Love the instant multi-tag search filters and the AI matchmaker. Makes discovering high-caliber AI tooling effortless.",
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
    <section className="py-14 border-t border-slate-200/60">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100/80 border border-sky-200 text-sky-800 text-xs font-semibold mb-2">
          <MessageSquare className="w-3.5 h-3.5 text-sky-600" />
          Community Proof
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Trusted by 10,000+ Founders & Tech Teams
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Here is what builders and SaaS teams say about getting discovered and featured on SaaSExpo.
        </p>
      </div>

      {/* Marquee Row */}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#f8fafc] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#f8fafc] to-transparent z-10 pointer-events-none" />

        <div
          ref={scrollRef1}
          className="flex gap-4 overflow-x-auto scrollbar-hide py-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {testimonials.concat(testimonials).map((t, idx) => (
            <div
              key={`${t.id}-${idx}`}
              className="rounded-3xl p-5 liquid-glass border border-white/90 w-[290px] sm:w-[360px] flex-shrink-0 flex flex-col justify-between shadow-md transition-all"
            >
              <div>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                    {t.name} <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                  </h4>
                  <p className="text-[11px] text-slate-500">{t.role}</p>
                </div>
                <span className="text-[10px] font-semibold text-sky-800 bg-sky-100/80 px-2.5 py-0.5 rounded-full border border-sky-200">
                  Verified Partner
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
