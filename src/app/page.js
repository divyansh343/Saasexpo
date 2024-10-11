import ToolCard from '@/components/tools/toolcard'
import CategoryFilter from '@/components/ui/home/category-filter'
// import TaskFilter from '@/components/ui/home/task-filter'
import { supabase } from '@/utils/supabase/supabase'
import { unstable_noStore as noStore } from 'next/cache'

export default async function Home() {
  noStore()

  const { data: tools, error } = await supabase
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

  const { data: categories } = await supabase.from('categories').select('id, name')
  const { data: tasks } = await supabase.from('tasks').select('id, name')

  if (error) {
    console.error('Error fetching tools:', error)
    return <div>Error loading tools</div>
  }

  return (
    <div className="container mx-auto py-10  text-gray-800">
      <div className="flex space-x-4 mb-6">
        <CategoryFilter categories={categories} />
        {/* <TaskFilter tasks={tasks} /> */}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  )
}