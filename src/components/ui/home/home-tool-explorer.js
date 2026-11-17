'use client'
import { useState } from 'react'
import LandingHero from './landing-hero'
import AIMatchmaker from './ai-matchmaker'
import SponsorShowcase from './sponsor-showcase'
import InteractiveToolGrid from './interactive-tool-grid'
import { Container } from '../containers'

export default function HomeToolExplorer({ initialTools = [], categories = [] }) {
  const [searchQuery, setSearchQuery] = useState('')

  const handleHeroSearch = (query) => {
    setSearchQuery(query || '')
    const contentElement = document.getElementById('content')
    if (contentElement) {
      contentElement.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Full-width iOS/macOS Hero Section */}
      <LandingHero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={handleHeroSearch}
      />

      <Container>
        {/* Bento: The $199 Powered by SaaSExpo Showcase */}
        <SponsorShowcase />

        {/* AI Tool Matchmaker Wizard */}
        <AIMatchmaker tools={initialTools} />

        {/* Tools Section Title */}
        <div id="content" className="pt-6 pb-2 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <span>Directory of Verified Software</span>
              <span className="text-sky-700 font-mono text-xs px-2.5 py-0.5 rounded-full bg-sky-100/80 border border-sky-200">
                v2.5
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Browse top rated platforms, filter by pricing, or search for your specific stack.
            </p>
          </div>
        </div>

        {/* Interactive Tool Grid with Client Filtering */}
        <div className="py-6">
          <InteractiveToolGrid
            initialTools={initialTools}
            categories={categories}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </div>
      </Container>
    </>
  )
}
