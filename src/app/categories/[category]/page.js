import ToolCard from '@/components/tools/toolcard'
import { supabase } from '@/utils/supabase/supabase'
import { Box } from 'lucide-react'
import Hero from '@/components/ui/home/hero'
import { Container } from '@/components/ui/containers'

export default async function CategoryPage({ params }) {
  const resolvedParams = await params
  const categorySlug = resolvedParams?.category

  const { data: category, error: categoryError } = await supabase
    .from('categories')
    .select('id, name')
    .eq('slug', categorySlug)
    .single()

  if (categoryError) {
    console.error('Error fetching category:', categoryError)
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
    .eq('category_id', category.id)

  if (toolsError) {
    console.error('Error fetching tools:', toolsError)
    return <div>Error loading data</div>
  }

  return (
    <>
      <Hero
        title={`Browse Tools For ${category.name}`}
        subtitle={`Explore tools specifically curated for ${category.name.toLowerCase()} tasks.`} icon={Box}
      />
      <Container className="mx-auto py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </Container>
    </>
  )
}
