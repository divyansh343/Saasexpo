import Link from 'next/link'
import { supabase } from '@/utils/supabase/supabase'
import { IterationCcwIcon, ChevronRight, Box } from 'lucide-react'

export default async function Sidebar() {
  const { data: categories } = await supabase.from('categories').select('id, name, slug').limit(16)
  const { data: tasks } = await supabase.from('tasks').select('id, name, slug').limit(16)

  return (
    <div className="border-2 p-4">
      <div className="mb-6 mt-6 md:mt-0">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <span className="text-blue-600"><Box /> </span> Popular Categories
        </h2>
        {categories.map((category) => (
          <Link key={category.id} href={`/categories/${category.slug}`}>
            <div className="flex items-center justify-between py-2 px-3 text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
              {category.name} Tools
              <ChevronRight className="h-4 w-4" />
            </div>
          </Link>
        ))}
      </div>
      <div>
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <span className="text-blue-600"><IterationCcwIcon /> </span> Popular Tasks
        </h2>
        {tasks.map((task) => (
          <Link key={task.id} href={`/tasks/${task.slug}`}>
            <div className="flex items-center justify-between py-2 px-3 text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
              {task.name} Tools
              <ChevronRight className="h-4 w-4" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}