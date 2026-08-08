import Breadcrumb from '@/components/layout/breadcrumb';
import { LucideLightbulb } from 'lucide-react'
import React from 'react'

const Hero = ({ title, subtitle, icon: Icon }) => {
  // Splitting the subtitle into lines
  const subtitleLines = subtitle.split('\n').filter(line => line.trim() !== '');

  return (

    <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white px-4 shadow-sm">
      <div className='max-w-7xl mx-auto grid justify-items-start pt-4'>
        {/* <Breadcrumb /> */}
      </div>
      <div className=' px-4 pb-12 pt-8 md:pt-12 md:pb-16'>
        <div className="max-w-6xl mx-auto grid justify-items-start">
          <h1 className="text-3xl md:text-4xl font-['Outfit'] font-bold mb-4 flex items-center gap-2">
            {title} {Icon && <Icon size={35} className='inline-block text-pink-300' />}
          </h1>
          {subtitleLines.map((line, index) => (
            <p key={index} className="text-lg opacity-90 font-['Outfit'] leading-relaxed">
              {line}
            </p>
          ))}
        </div>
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