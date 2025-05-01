"use client"

import { useEffect, useRef } from "react"
import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Alex Chen",
    role: "Founder, PixelDeck",
    quote:
      "SaasExpo helped us get 1,200+ signups in the first week. The exposure to builders and early adopters is unreal.",
    avatar: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 2,
    name: "Maria Lopez",
    role: "Growth Marketer, LaunchKit",
    quote:
      "Perfect platform for early-stage SaaS. We found beta testers, users, and even a few angel investors here.",
    avatar: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 3,
    name: "Jordan Malik",
    role: "Indie Hacker",
    quote:
      "As a solo founder, SaasExpo has been my go-to for traction. Honest feedback, real users, and zero gatekeeping.",
    avatar: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 4,
    name: "Elena Petrova",
    role: "Product Designer, Remotify",
    quote:
      "Listing on SaasExpo felt like launching on Product Hunt, but with a stronger builder community and better CTR.",
    avatar: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 5,
    name: "Ravi Patel",
    role: "Developer, AIForms",
    quote:
      "We're getting consistent traffic and real paying customers after being featured on SaasExpo. Can't recommend it enough.",
    avatar: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 6,
    name: "Jessica Moore",
    role: "Community Manager, Stackly",
    quote:
      "Love the clean UI and category filters. Makes it super easy for users to discover and upvote new tools.",
    avatar: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 7,
    name: "Tommy Nguyen",
    role: "Founder, Podlynk",
    quote:
      "Every SaaS founder needs to list here. Early traction + feedback loop = product-market fit acceleration.",
    avatar: "/placeholder.svg?height=60&width=60",
  },
  {
    id: 8,
    name: "Sara Kim",
    role: "Marketer, SaaSLaunchpad",
    quote:
      "Our campaign ROI doubled just by adding a listing on SaasExpo to our launch stack.",
    avatar: "/placeholder.svg?height=60&width=60",
  },
]

export function TestimonialSection() {
  const scrollRef1 = useRef(null)
  const scrollRef2 = useRef(null)

  useEffect(() => {
    const scrollContainer = scrollRef1.current
    if (!scrollContainer) return

    const scrollWidth = scrollContainer.scrollWidth / 2

    const scroll = () => {
      if (scrollContainer.scrollLeft >= scrollWidth) {
        scrollContainer.scrollLeft = 0
      } else {
        scrollContainer.scrollLeft += 1
      }
    }

    const scrollInterval = setInterval(scroll, 20)

    return () => clearInterval(scrollInterval)
  }, [])

  useEffect(() => {
    const scrollContainer = scrollRef2.current
    if (!scrollContainer) return

    const scrollWidth = scrollContainer.scrollWidth / 2

    const scroll = () => {
      if (scrollContainer.scrollLeft <= 0) {
        scrollContainer.scrollLeft = scrollWidth
      } else {
        scrollContainer.scrollLeft -= 1
      }
    }

    const scrollInterval = setInterval(scroll, 20)

    return () => clearInterval(scrollInterval)
  }, [])

  const firstRowTestimonials = testimonials.slice(0, 4)
  const secondRowTestimonials = testimonials.slice(4)

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">😀 Loud wall from our members</h2>

        {/* First Row: Scroll Left to Right */}
        <div className="relative overflow-hidden mb-12">
          <div
            ref={scrollRef1}
            className="flex gap-6 overflow-x-auto scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {firstRowTestimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
            {firstRowTestimonials.map((t) => (
              <TestimonialCard key={`clone-${t.id}`} testimonial={t} />
            ))}
          </div>
        </div>

        {/* Second Row: Scroll Right to Left */}
        <div className="relative overflow-hidden">
          <div
            ref={scrollRef2}
            className="flex gap-6 overflow-x-auto scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {secondRowTestimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
            {secondRowTestimonials.map((t) => (
              <TestimonialCard key={`clone-${t.id}`} testimonial={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-gray-50/40 border p-6 rounded-lg shadow-sm flex flex-col w-[280px] md:w-[380px] flex-shrink-0">
      <div className="flex mb-2">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-gray-700 mb-4 flex-grow">"{testimonial.quote}"</p>
      <div className="flex items-center mt-4">
        <div>
          <h4 className="font-medium text-gray-900">{testimonial.name}</h4>
          <p className="text-gray-500 text-sm">{testimonial.role}</p>
        </div>
      </div>
    </div>
  )
}