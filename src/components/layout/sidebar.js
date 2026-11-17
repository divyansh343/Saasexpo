import Link from 'next/link'
import { supabase } from '@/utils/supabase/supabase'
import { IterationCcwIcon, ChevronRight, Box } from 'lucide-react'

export default async function Sidebar() {
  const { data: categories } = await supabase.from('categories').select('id, name, slug').limit(16)
  const { data: tasks } = await supabase.from('tasks').select('id, name, slug').limit(16)

  const categoryList = categories || []
  const taskList = tasks || []

  return (
    <div className="liquid-glass rounded-3xl p-6 shadow-xl shadow-slate-200/50 text-slate-900">
      <div className="mb-6 mt-6 md:mt-0">
        <h2 className="text-sm font-bold mb-3 flex items-center gap-2 text-slate-900 uppercase tracking-wider">
          <span className="text-sky-600"><Box className="w-4 h-4" /></span> Popular Categories
        </h2>
        <div className="space-y-1">
          {categoryList.map((category) => (
            <Link key={category.id} href={`/categories/${category.slug}`}>
              <div className="flex items-center justify-between py-2 px-3 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-white/80 rounded-xl transition-colors">
                <span>{category.name}</span>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="pt-4 border-t border-slate-200/60">
        <h2 className="text-sm font-bold mb-3 flex items-center gap-2 text-slate-900 uppercase tracking-wider">
          <span className="text-indigo-600"><IterationCcwIcon className="w-4 h-4" /></span> Popular Tasks
        </h2>
        <div className="space-y-1">
          {taskList.map((task) => (
            <Link key={task.id} href={`/tasks/${task.slug}`}>
              <div className="flex items-center justify-between py-2 px-3 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-white/80 rounded-xl transition-colors">
                <span>{task.name}</span>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
