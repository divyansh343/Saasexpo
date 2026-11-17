import React from 'react'
import { LucideLightbulb } from 'lucide-react'

const Hero = ({ title, subtitle, icon: Icon }) => {
  const subtitleLines = subtitle.split('\n').filter(line => line.trim() !== '');

  return (
    <div className="relative border-b border-slate-200/60 px-4 py-12 md:py-16 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-gradient-to-r from-sky-400/15 via-indigo-400/10 to-pink-400/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-3 flex items-center gap-3">
          <span>{title}</span>
          {Icon && <Icon size={32} className="inline-block text-sky-600" />}
        </h1>
        {subtitleLines.map((line, index) => (
          <p key={index} className="text-sm md:text-base text-slate-600 max-w-2xl leading-relaxed">
            {line}
          </p>
        ))}
      </div>
    </div>
  )
}

Hero.defaultProps = {
  title: 'Discover Top Software Solutions',
  subtitle: `Navigate through our curated list of Software platforms. Explore innovative and efficient solutions.`,
  icon: LucideLightbulb,
}

export default Hero
