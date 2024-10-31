import { ChevronRight, IterationCcwIcon } from "lucide-react"
import Link from "next/link"
import { supabase } from '@/utils/supabase/supabase'
import { Input } from '@/shadcn/ui/input'

export default async function TasksPage() {
  const { data: tasks, error } = await supabase
    .from('tasks')
    .select('id, name, slug')

  if (error) {
    console.error('Error fetching tasks:', error)
    return <div>Error loading tasks</div>
  }

  return (
    <div className="w-full">
      <div className="bg-[#002A3A] text-white px-4 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Browse Our Task Categories</h1>
          <p className="text-lg opacity-90">
            Find the right tools for your tasks.
            <br />
            Explore our comprehensive collection of task management solutions.
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-[1fr,320px] gap-8">
          <div>
            <div className="mb-6">
              <label htmlFor="search" className="block text-lg mb-2">
                What kind of task tools are you looking for?
              </label>
              <Input
                id="search"
                placeholder="Search tasks..."
                className="w-full border-gray-300"
              />
            </div>
            <div className="space-y-1">
              {tasks.map((task) => (
                <Link
                  key={task.id}
                  href={`/tasks/${task.slug}`}
                  className="block py-2 px-3 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                >
                  {task.name} tools
                </Link>
              ))}
            </div>
          </div>
          <div className="border-2 p-4">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="text-blue-600"> <IterationCcwIcon/> </span> Popular Tasks
            </h2>
            <div className="space-y-1">
              {tasks.slice(0, 8).map((task) => (
                <Link
                  key={task.id}
                  href={`/tasks/${task.slug}`}
                  className="flex items-center justify-between py-2 px-3 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                >
                  {task.name} tools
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