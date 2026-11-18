import { notFound } from 'next/navigation'
import ToolCard from '@/components/tools/toolcard'
import { supabase } from '@/utils/supabase/supabase'
import { BoxIcon } from 'lucide-react'
import Hero from '@/components/ui/home/hero'
import { Container } from '@/components/ui/containers'
import siteConfig from '../../../../site-config'

export async function generateMetadata({ params }) {
  const resolvedParams = await params
  const taskSlug = resolvedParams?.task

  if (!taskSlug) {
    return {
      title: 'Task Not Found',
      description: 'The requested task could not be found',
      robots: { index: false, follow: false }
    }
  }

  const { data: task } = await supabase
    .from('tasks')
    .select('name')
    .eq('slug', taskSlug)
    .single()

  if (!task) {
    return {
      title: 'Task Not Found',
      description: 'The requested task could not be found',
      robots: { index: false, follow: false }
    }
  }

  const pageTitle = `Verified Tools for ${task.name} - Curated Stack`
  const pageDescription = `Find the highest-rated software and AI tools specifically optimized for ${task.name.toLowerCase()} workflows. Verified audits, benchmarks, and community reviews.`
  const canonicalUrl = `${siteConfig.url}/tasks/${taskSlug}`
  const ogImage = `${siteConfig.url}/tasks/${taskSlug}/opengraph-image`

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: [
      ...siteConfig.keywords,
      task.name,
      `${task.name} tools`,
      `${task.name} software`,
      `best tools for ${task.name}`
    ],
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title: `${pageTitle} | ${siteConfig.organizationName}`,
      description: pageDescription,
      url: canonicalUrl,
      siteName: siteConfig.organizationName,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `Verified Tools for ${task.name} on SaaSExpo`,
          type: 'image/png'
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [ogImage]
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      }
    }
  }
}

export default async function TaskPage({ params }) {
  const resolvedParams = await params
  const taskSlug = resolvedParams?.task

  const { data: task, error: taskError } = await supabase
    .from('tasks')
    .select('id, name, slug')
    .eq('slug', taskSlug)
    .single()

  if (taskError || !task) {
    notFound()
  }

  const { data: tools } = await supabase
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

  const toolList = tools || []

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteConfig.url}/tasks/${task.slug}#collection`,
    name: `Tools for ${task.name}`,
    description: `Curated tools for ${task.name} on SaaSExpo.`,
    url: `${siteConfig.url}/tasks/${task.slug}`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: toolList.length,
      itemListElement: toolList.map((tool, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: tool.title,
        url: `${siteConfig.url}/tools/${tool.slug}`
      }))
    }
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteConfig.url
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Tasks',
        item: `${siteConfig.url}/tasks`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: task.name,
        item: `${siteConfig.url}/tasks/${task.slug}`
      }
    ]
  }

  return (
    <main className="min-h-screen text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Hero
        title={`Verified Tools For ${task.name}`}
        subtitle={`Explore verified software tools specifically curated for ${task.name.toLowerCase()} workflows.`}
        icon={BoxIcon}
      />
      <Container className="mx-auto py-12">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-6">
          <span>Found <strong className="text-slate-900">{toolList.length}</strong> listings for {task.name}</span>
        </div>

        {toolList.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {toolList.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl liquid-glass p-12 text-center text-slate-500">
            No tools listed for this task workflow yet.
          </div>
        )}
      </Container>
    </main>
  )
}
