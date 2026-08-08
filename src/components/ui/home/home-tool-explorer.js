'use client'
import { useState } from 'react'
import LandingHero from './landing-hero'
import AIMatchmaker from './ai-matchmaker'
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
      {/* Full-width Revamped Hero Section */}
      <LandingHero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={handleHeroSearch}
      />

      <Container>
        {/* AI Tool Matchmaker Wizard */}
        <AIMatchmaker tools={initialTools} />

        {/* Tools Section Title */}
        <div id="content" className="pt-4 pb-2 flex items-center justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Explore AI & SaaS Tools <span className="text-indigo-600 font-mono text-sm">v2.5</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Browse top rated platforms, filter by pricing, or search for your specific workflow.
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
