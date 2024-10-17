import Link from 'next/link'
import { supabase } from '@/utils/supabase/supabase'
import { ChevronRightIcon } from 'lucide-react'

export default async function CategoriesPage() {
  const { data: categories, error } = await supabase
    .from('categories')
    .select('id, name, slug')

  if (error) {
    console.error('Error fetching categories:', error)
    return <div>Error loading categories</div>
  }

  return (
    <div className="container mx-auto py-10">
      <nav className="flex mb-8" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1 md:space-x-3">
          <li className="inline-flex items-center">
            <Link href="/" className="hover:text-[#16a34a] cursor-pointer py-1 px-2 my-1 text-sm transition-colors duration-300 border border-gray-300 flex items-center">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>
              Home
              <ChevronRightIcon className="h-4 w-4 ml-auto" />
            </Link>
          </li>
          <li aria-current="page">
            <div className="hover:text-[#16a34a] cursor-pointer py-1 px-2 my-1 text-sm transition-colors duration-300 border border-gray-300 flex items-center">
              All Categories
              <ChevronRightIcon className="h-4 w-4 ml-auto" />
            </div>
          </li>
        </ol>
      </nav>
      <h1 className="text-4xl font-bold mb-8">All Categories</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link key={category.id} href={`/categories/${category.slug}`} className="hover:text-[#16a34a] cursor-pointer py-3 px-6 text-xl transition-colors duration-300 border border-gray-300 flex items-center">
            {category.name} tools
            <ChevronRightIcon className="h-6 w-6 ml-auto" />
          </Link>
        ))}
      </div>
    </div>
  )
}