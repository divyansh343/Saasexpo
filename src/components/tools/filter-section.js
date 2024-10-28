'use client'

import { useState } from 'react'
import { supabase } from '@/utils/supabase/supabase'
import ToolCard from './toolcard'
import Sidebar from '../layout/sidebar'

export default function FilterSection({ categories, tasks, initialTools }) {
  const [tools, setTools] = useState(initialTools)
  const [filters, setFilters] = useState({
    category: null,
    task: null,
    pricing: null,
    search: '',
    sort: null
  })

  const handleFilter = async (type, value) => {
    const newFilters = {
      ...filters,
      [type]: value
    }
    setFilters(newFilters)

    let query = supabase
      .from('tools')
      .select(`
        id, 
        title,
        slug,
        short_description,
        description,
        headline,
        url,
        banner_url,
        logo_url,
        category_id,
        task_id,
        tags,
        features,
        pricing_type,
        verified,
        flames,
        stars,
        pros,
        cons,
        created_at,
        updated_at
      `)

    if (newFilters.category) query = query.eq('category_id', newFilters.category)
    if (newFilters.task) query = query.eq('task_id', newFilters.task)
    if (newFilters.pricing) query = query.eq('pricing_type', newFilters.pricing)
    if (newFilters.search) query = query.ilike('title', `%${newFilters.search}%`)

    if (newFilters.sort) {
      switch (newFilters.sort) {
        case 'Most Popular':
          query = query.order('flames', { ascending: false })
          break
        case 'Newest':
          query = query.order('created_at', { ascending: false })
          break
        case 'Highest Rated':
          query = query.order('stars', { ascending: false })
          break
      }
    }

    const { data, error } = await query

    if (error) {
      console.error('Error fetching tools:', error)
      return
    }

    setTools(data)
  }

  return (
    <>
      {/* <div className="bg-white shadow-sm rounded-lg p-4 mb-6">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center space-x-2">
            <select 
              className="px-3 py-2 border rounded-md text-sm"
              onChange={(e) => handleFilter('category', e.target.value)}
              value={filters.category || ''}
            >
              <option value="">All Categories</option>
              {categories?.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
            
            <select 
              className="px-3 py-2 border rounded-md text-sm"
              onChange={(e) => handleFilter('task', e.target.value)}
              value={filters.task || ''}
            >
              <option value="">All Tasks</option>
              {tasks?.map(task => (
                <option key={task.id} value={task.id}>{task.name}</option>
              ))}
            </select>

            <select 
              className="px-3 py-2 border rounded-md text-sm"
              onChange={(e) => handleFilter('pricing', e.target.value)}
              value={filters.pricing || ''}
            >
              <option value="">All Pricing</option>
              <option value="free">Free</option>
              <option value="paid">Paid</option>
              <option value="freemium">Freemium</option>
            </select>
          </div>

          <div className="flex-1">
            <input
              type="search"
              placeholder="Search tools..."
              className="w-full px-3 py-2 border rounded-md text-sm"
              onChange={(e) => handleFilter('search', e.target.value)}
              value={filters.search}
            />
          </div>

          <select 
            className="px-3 py-2 border rounded-md text-sm"
            onChange={(e) => handleFilter('sort', e.target.value)}
            value={filters.sort || ''}
          >
            <option value="">Sort By</option>
            <option value="Most Popular">Most Popular</option>
            <option value="Newest">Newest</option>
            <option value="Highest Rated">Highest Rated</option>
          </select>
        </div>
      </div> */}
      
      <div className="flex flex-col md:flex-row">
        <div className="w-full md:w-3/4 pr-0 md:pr-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
            {tools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
        <div className="w-full md:w-1/4 mt-6 md:mt-0">
          <Sidebar />
        </div>
      </div>
    </>
  )
}