'use client'
import { useEffect, useRef } from "react"
import Image from "next/image"
import { LogsIcon } from 'lucide-react'

export default function Featured({ cards }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (container) {
      const scroll = () => {
        container.scrollLeft += 1
        if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
          container.scrollLeft = 0
        }
      }
      const interval = setInterval(scroll, 20)
      return () => clearInterval(interval)
    }
  }, [])

  return (
    <div className='grid justify-items-center'>
      <hr className="my-8 border-gray-200" />
      <h2 className="text-3xl prose font-bold mb-6"> Featured Saas</h2>
      <hr className="my-4 border-gray-200" />
      <div ref={containerRef} className="flex overflow-x-auto space-x-4 p-4">
        {cards.map((card, index) => (
          <div key={index} className="flex-none w-80 bg-white rounded-lg shadow-lg">
            <Image
              src={card.banner_url}
              alt={card.title}
              width={320}
              height={180}
              className="rounded-t-lg"
            />
            <div className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">{card.title}</h3>
                <LogsIcon className="w-6 h-6" />
              </div>
              <p className="mt-1 text-gray-600">{card.headline}</p>
              <div className="mt-2 flex justify-between items-center">
                <span className="text-sm text-gray-500">Ad</span>
                <button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors">
                  VIEW
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}