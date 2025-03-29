import Breadcrumb from '@/components/layout/breadcrumb';
import { LucideLightbulb } from 'lucide-react'
import React from 'react'

const Hero = ({ title, subtitle, icon: Icon }) => {
  // Splitting the subtitle into lines
  const subtitleLines = subtitle.split('\n').filter(line => line.trim() !== '');

  return (

    <div className="bg-[#2563eb] text-white px-4">
      <div className='max-w-7xl mx-auto grid justify-items-start pt-4'>
        {/* <Breadcrumb /> */}
      </div>
      <div className=' px-4 pb-12 pt-8 md:pt-12 md:pb-16'>
        <div className="max-w-6xl mx-auto grid justify-items-start">
          <h1 className="text-3xl md:text-4xl font-['Outfit'] font-bold mb-4">
            {title} {Icon && <Icon size={35} className='inline-block' />}
          </h1>
          {subtitleLines.map((line, index) => (
            <p key={index} className="text-lg opacity-90 font-['Outfit']">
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