import ToolCard from '@/components/tools/toolcard'
import { supabase } from '@/utils/supabase/supabase'
import Link from 'next/link'
import { ChevronRightIcon } from 'lucide-react'

export default async function TaskPage({ params }) {
  const { data: task, error: taskError } = await supabase
    .from('tasks')
    .select('id, name')
    .eq('slug', params.task)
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
    <div className="container mx-auto py-10">
      <nav className="flex mb-8" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1 md:space-x-3">
          <li className="inline-flex items-center">
            <Link href="/" className="hover:text-[#16a34a] cursor-pointer py-1 px-2 my-1 text-sm transition-colors duration-300 border border-gray-300 flex items-center">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>
              Home
              <ChevronRightIcon className="h-4 w-4 ml-auto" />
            </Link>
          </li>
          <li>
            <Link href="/tasks" className="hover:text-[#16a34a] cursor-pointer py-1 px-2 my-1 text-sm transition-colors duration-300 border border-gray-300 flex items-center">
              Tasks
              <ChevronRightIcon className="h-4 w-4 ml-auto" />
            </Link>
          </li>
          <li aria-current="page">
            <div className="hover:text-[#16a34a] cursor-pointer py-1 px-2 my-1 text-sm transition-colors duration-300 border border-gray-300 flex items-center">
              Tools for {task.name}
              <ChevronRightIcon className="h-4 w-4 ml-auto" />
            </div>
          </li>
        </ol>
      </nav>
      <h1 className="text-4xl font-bold mb-8">Tools for <span className='text-[#16a34a]'>{task.name}</span>  task</h1>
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
    </div>
  )
}
