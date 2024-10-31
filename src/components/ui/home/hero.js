import { LucideLightbulb } from 'lucide-react'
import React from 'react'

const Hero = ({ title, subtitle, icon: Icon }) => {
  // Splitting the subtitle into lines
  const subtitleLines = subtitle.split('\n').filter(line => line.trim() !== '');

  return (
    <div className="bg-[#2563eb] text-white px-4 py-12 md:py-16">
      <div className="max-w-6xl mx-auto grid justify-items-start">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          {title} {Icon && <Icon size={35} className='inline-block' />}
        </h1>
        {subtitleLines.map((line, index) => (
          <p key={index} className="text-lg opacity-90">
            {line}
          </p>
        ))}
      </div>
    </div>
  )
}

Hero.defaultProps = {
  title: 'Discover Top Software Solutions',
  subtitle: `Navigate through our curated list of Software platforms. 
  Explore innovative and efficient solutions.`,
  icon: LucideLightbulb,
}

export default Hero