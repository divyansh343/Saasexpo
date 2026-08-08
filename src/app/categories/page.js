import { ChevronRight, Folder, Sparkles, Layers, Search } from "lucide-react"
import Link from "next/link"
import { supabase } from '@/utils/supabase/supabase'
import { Container } from '@/components/ui/containers'

export default async function CategoriesPage() {
  const { data: categories, error } = await supabase
    .from('categories')
    .select('id, name, slug')
    .order('name')

  if (error) {
    console.error('Error fetching categories:', error)
  }

  const categoryList = categories || []

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen py-10">
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
            <Folder className="w-3.5 h-3.5 text-indigo-600" />
            Software Directory Index v2.5
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Browse AI & SaaS <span className="gradient-text">Categories</span>
          </h1>
          <p className="text-xs sm:text-base text-slate-600">
            Find targeted software solutions, AI generators, and productivity platforms organized by industry.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categoryList.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="glass-card p-5 rounded-2xl border border-slate-200 hover:border-indigo-300 transition-all flex items-center justify-between group bg-white shadow-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                  <Folder className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {category.name}
                  </h3>
                  <span className="text-[11px] text-slate-500">Explore Tools</span>
                </div>
              </div>

              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </Container>
    </div>
  )
}