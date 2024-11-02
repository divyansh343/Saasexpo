import Link from 'next/link'
import { supabase } from '@/utils/supabase/supabase'
import { BriefcaseIcon, FolderIcon, ChevronRightIcon } from 'lucide-react'

export default async function Sidebar() {
  const { data: categories } = await supabase.from('categories').select('id, name, slug').limit(12)
  const { data: tasks } = await supabase.from('tasks').select('id, name, slug').limit(12)

  return (
    <div className="rounded-lg px-2 bg-white lg:sticky lg:top-0">
      <div className="mb-6 mt-6 md:mt-0">
        <h3 className="text-lg font-semibold mb-3 mx-2 text-gray-800 flex items-center">
          <FolderIcon className="h-5 w-5 mr-2" />
          Tools By Categories
        </h3>
        {categories.map((category) => (
          <Link key={category.id} href={`/categories/${category.slug}`}>
            <div className="hover:text-blue-800 cursor-pointer py-1 px-2 my-1 text-sm transition-colors duration-300 border border-gray-300 flex items-center">
              {category.name} Tools
              <ChevronRightIcon className="h-4 w-4 ml-auto" />
            </div>
          </Link>
        ))}
        {categories.length > 10 && (
          <Link href="/categories">
            <div className="text-blue-600 hover:text-blue-800 text-start py-2 text-sm font-medium">
              View All Categories (80+)
            </div>
          </Link>
        )}
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-3 mx-2 text-gray-800 flex items-center">
          <BriefcaseIcon className="h-5 w-5 mr-2" />
          Tools By Tasks
        </h3>
        {tasks.map((task) => (
          <Link key={task.id} href={`/tasks/${task.slug}`}>
            <div className="hover:text-blue-800 cursor-pointer py-1 px-2 my-1 text-sm transition-colors duration-300 border border-gray-300 flex items-center">
              {task.name} Tools
              <ChevronRightIcon className="h-4 w-4 ml-auto" />
            </div>
          </Link>
        ))}
        {tasks.length > 10 && (
          <Link href="/tasks">
            <div className="text-blue-600 hover:text-blue-800 text-start py-2 text-sm font-medium">
              View All Tasks (100+)
            </div>
          </Link>
        )}
      </div>
    </div>
  )
}