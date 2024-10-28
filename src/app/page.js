import Sidebar from '@/components/layout/sidebar'
import FilterSection from '@/components/tools/filter-section'
import ToolCard from '@/components/tools/toolcard'
import { Container } from '@/components/ui/containers'
import { supabase } from '@/utils/supabase/supabase'
import { unstable_noStore as noStore } from 'next/cache'

export default async function Home() {
  noStore()

  const { data: categories } = await supabase.from('categories').select('id, name')
  const { data: tasks } = await supabase.from('tasks').select('id, name')
  const { data: initialTools } = await supabase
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

  return (
    <Container>
      <div className="mx-auto py-10 text-gray-800">
        <FilterSection 
          categories={categories} 
          tasks={tasks} 
          initialTools={initialTools}
        />

        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-3/4 pr-0 md:pr-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
              {initialTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
          <div className="w-full md:w-1/4 mt-6 md:mt-0">
            <Sidebar />
          </div>
        </div>
      </div>
    </Container>
  )
}