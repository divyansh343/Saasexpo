import ToolCard from '@/components/tools/toolcard'
import CategoryFilter from '@/components/ui/home/category-filter'
// import TaskFilter from '@/components/ui/home/task-filter'
import { supabase } from '@/utils/supabase/supabase'
import { unstable_noStore as noStore } from 'next/cache'

export default async function Home() {
  noStore()

  const { data: tools, error } = await supabase
    .from('tools')
    .select('id, slug, title, short_description, headline, tags, flames, stars, category_id, task_id')

  const { data: categories } = await supabase.from('categories').select('id, name')
  const { data: tasks } = await supabase.from('tasks').select('id, name')

  if (error) {
    console.error('Error fetching tools:', error)
    return <div>Error loading tools</div>
  }

  return (
    // Add a dark background color and adjust text colors
    <div className="container mx-auto py-10 bg-gray-900 text-gray-200">
      <div className="flex space-x-4 mb-6">
        <CategoryFilter categories={categories} />
        {/* <TaskFilter tasks={tasks} /> */}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          // Pass a dark theme prop to the ToolCard component
          <ToolCard key={tool.id} tool={tool} darkTheme />
        ))}
      </div>
    </div>
  )
}