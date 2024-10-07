import ToolCard from '@/components/tools/toolcard'
import { supabase } from '@/utils/supabase/supabase'

export default async function CategoryPage({ params }) {
  const { data: category, error: categoryError } = await supabase
    .from('categories')
    .select('id, name')
    .eq('name', params.category)
    .single()

  if (categoryError) {
    console.error('Error fetching category:', categoryError)
    return <div>Error loading category</div>
  }

  const { data: tools, error: toolsError } = await supabase
    .from('tools')
    .select('id, slug, title, short_description, headline, tags, flames, stars')
    .eq('category_id', category.id)

  if (toolsError) {
    console.error('Error fetching tools:', toolsError)
    return <div>Error loading tools</div>
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-4xl font-bold mb-8">Tools in {category.name}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  )
}
