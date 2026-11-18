import { ChevronRight, CheckCircle2, Sparkles } from "lucide-react"
import Link from "next/link"
import { supabase } from '@/utils/supabase/supabase'
import { Container } from '@/components/ui/containers'
import siteConfig from '../../../site-config'

export const metadata = {
  title: 'Browse Tools by Task & Workflow',
  description: 'Filter verified software and AI tools by specific workflow tasks: code generation, SEO, image editing, copywriting, automation, and analytics.',
  alternates: {
    canonical: `${siteConfig.url}/tasks`
  },
  openGraph: {
    title: 'Browse Tools by Task & Workflow | SaaSExpo',
    description: 'Filter verified software and AI tools by specific workflow tasks. Benchmarked and reviewed.',
    url: `${siteConfig.url}/tasks`,
    siteName: siteConfig.organizationName,
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: 'SaaSExpo Tasks Directory',
        type: 'image/png'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Browse Tools by Task & Workflow | SaaSExpo',
    description: 'Filter verified software and AI tools by specific workflow tasks.',
    images: [`${siteConfig.url}/opengraph-image`]
  }
}

export default async function TasksPage() {
  const { data: tasks, error } = await supabase
    .from('tasks')
    .select('id, name, slug')
    .order('name')

  if (error) {
    console.error('Error fetching tasks:', error)
  }

  const taskList = tasks || []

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
      }
    ]
  }

  const taskCollectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteConfig.url}/tasks#collection`,
    name: 'Browse Software by Workflow Task',
    description: 'Complete workflow taxonomy of verified tools indexed on SaaSExpo.',
    url: `${siteConfig.url}/tasks`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: taskList.length,
      itemListElement: taskList.map((task, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: task.name,
        url: `${siteConfig.url}/tasks/${task.slug}`
      }))
    }
  }

  return (
    <main className="min-h-screen py-12 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(taskCollectionSchema) }}
      />
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-100/80 border border-indigo-200 text-indigo-800 text-xs font-semibold shadow-xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
            Task Workflow Index v2.5
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Browse Tools by <span className="gradient-text-blue">Task &amp; Workflow</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            Find specialized tools designed specifically for your daily development, marketing, design, and automation tasks.
          </p>
        </div>

        {/* Tasks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {taskList.map((task) => (
            <Link
              key={task.id}
              href={`/tasks/${task.slug}`}
              aria-label={`Browse tools for ${task.name}`}
              className="p-5 rounded-2xl liquid-glass hover:bg-white/90 border border-white/90 transition-all flex items-center justify-between group shadow-sm hover:shadow-lg hover:shadow-indigo-500/10 hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform shadow-xs">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {task.name}
                  </h2>
                  <span className="text-[11px] text-slate-400">View Solutions</span>
                </div>
              </div>

              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </Container>
    </main>
  )
}
