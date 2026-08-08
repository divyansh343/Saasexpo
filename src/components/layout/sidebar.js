import Link from 'next/link'
import { supabase } from '@/utils/supabase/supabase'
import { IterationCcwIcon, ChevronRight, Box } from 'lucide-react'

export default async function Sidebar() {
  const { data: categories } = await supabase.from('categories').select('id, name, slug').limit(16)
  const { data: tasks } = await supabase.from('tasks').select('id, name, slug').limit(16)

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-slate-900">
      <div className="mb-6 mt-6 md:mt-0">
        <h2 className="text-base font-bold mb-3 flex items-center gap-2 text-slate-900">
          <span className="text-indigo-600"><Box className="w-5 h-5" /> </span> Popular Categories
        </h2>
        <div className="space-y-1">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.slug}`}>
              <div className="flex items-center justify-between py-2 px-3 text-xs font-semibold text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors">
                <span>{category.name} Tools</span>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="pt-4 border-t border-slate-100">
        <h2 className="text-base font-bold mb-3 flex items-center gap-2 text-slate-900">
          <span className="text-purple-600"><IterationCcwIcon className="w-5 h-5" /> </span> Popular Tasks
        </h2>
        <div className="space-y-1">
          {tasks.map((task) => (
            <Link key={task.id} href={`/tasks/${task.slug}`}>
              <div className="flex items-center justify-between py-2 px-3 text-xs font-semibold text-slate-700 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-colors">
                <span>{task.name} Tools</span>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}