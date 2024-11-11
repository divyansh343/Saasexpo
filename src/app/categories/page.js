import { ChevronRight, IterationCcwIcon, ShoppingBag } from "lucide-react"
import Link from "next/link"
import { supabase } from '@/utils/supabase/supabase'
import { Input } from '@/shadcn/ui/input'
import Hero from '@/components/ui/home/hero'

export default async function CategoriesPage() {
  const { data: categories, error } = await supabase
    .from('categories')
    .select('id, name, slug')

  if (error) {
    console.error('Error fetching categories:', error)
    return <div>Error loading categories</div>
  }

  return (
    <div className="w-full">
      {/* <div className="bg-[#002A3A] text-white/90 px-4 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Browse Our Software Categories</h1>
          <p className="text-lg opacity-90">
            Find your software in one of our categories.
            <br />
            Comprehensive solutions for all your business needs.
          </p>
        </div>
      </div> */}
      <Hero
        title="Browse Our Software Categories"
        subtitle="Find your software in one of our categories. 
      Comprehensive solutions for all your business needs."
        icon={ShoppingBag}
      />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-[1fr,320px] gap-8">
          <div>
            <div className="mb-6">
              <label htmlFor="search" className="block text-lg mb-2">
                What kind of software are you looking for?
              </label>
              <Input
                id="search"
                placeholder="Search categories..."
                className="w-full border-gray-300"
              />
            </div>
            <div className="space-y-1">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className="block py-2 px-3 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                >
                  {category.name} tools
                </Link>
              ))}
            </div>
          </div>
          <div className="border-2 p-4">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="text-blue-600"><IterationCcwIcon /> </span> Popular Categories
            </h2>
            <div className="space-y-1">
              {categories.slice(0, 8).map((category) => (
                <Link
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className="flex items-center justify-between py-2 px-3 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                >
                  {category.name} tools
                  <ChevronRight className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}