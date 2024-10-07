import ToolCard from '@/components/tools/toolcard'
import { supabase } from '@/utils/supabase/supabase'

export default async function TaskPage({ params }) {
  const { data: tools, error: toolsError } = await supabase
    .from('tools')
    .select('id, slug, title, short_description, headline, tags, flames, stars')
    .eq('task_id', params.id)

  const { data: task, error: taskError } = await supabase
    .from('tasks')
    .select('name')
    .eq('id', params.id)
    .single()

  if (toolsError || taskError) {
    console.error('Error fetching data:', toolsError || taskError)
    return <div>Error loading data</div>
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-4xl font-bold mb-8">Tools for {task?.name}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  )
}
