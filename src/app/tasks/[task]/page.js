import ToolCard from '@/components/tools/toolcard'
import { supabase } from '@/utils/supabase/supabase'
import { BoxIcon, ChevronRightIcon } from 'lucide-react'
import Hero from '@/components/ui/home/hero'
import { Container } from '@/components/ui/containers'

export default async function TaskPage({ params }) {
  const resolvedParams = await params
  const taskSlug = resolvedParams?.task

  const { data: task, error: taskError } = await supabase
    .from('tasks')
    .select('id, name')
    .eq('slug', taskSlug)
    .single()

  if (taskError) {
    console.error('Error fetching task:', taskError)
    return <div>Error loading data</div>
  }

  const { data: tools, error: toolsError } = await supabase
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
    .eq('task_id', task.id)

  if (toolsError) {
    console.error('Error fetching tools:', toolsError)
    return <div>Error loading data</div>
  }

  return (
    <>
      <Hero
        title={`Browse Tools For ${task.name} Tasks`}
        subtitle={`Explore tools specifically curated for ${task.name.toLowerCase()} tasks.`} icon={BoxIcon}
      />
      <Container className="mx-auto py-10">
        {tools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <h2 className="text-2xl font-semibold mb-4">No tools found</h2>
            <p className="text-gray-600">
              We couldn't find any tools for this task. Check back later or explore other tasks.
            </p>
          </div>
        )}
      </Container>
    </>
  )
}
