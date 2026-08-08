import { ChevronRight, CheckCircle2, Sparkles, Layers } from "lucide-react"
import Link from "next/link"
import { supabase } from '@/utils/supabase/supabase'
import { Container } from '@/components/ui/containers'

export default async function TasksPage() {
  const { data: tasks, error } = await supabase
    .from('tasks')
    .select('id, name, slug')
    .order('name')

  if (error) {
    console.error('Error fetching tasks:', error)
  }

  const taskList = tasks || []

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen py-10">
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
            Task Workflow Index v2.5
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Browse Tools by <span className="gradient-text">Task & Workflow</span>
          </h1>
          <p className="text-xs sm:text-base text-slate-600">
            Find specialized tools designed specifically for your daily development, marketing, design, and automation tasks.
          </p>
        </div>

        {/* Tasks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {taskList.map((task) => (
            <Link
              key={task.id}
              href={`/tasks/${task.slug}`}
              className="glass-card p-5 rounded-2xl border border-slate-200 hover:border-purple-300 transition-all flex items-center justify-between group bg-white shadow-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
                    {task.name}
                  </h3>
                  <span className="text-[11px] text-slate-500">View Solutions</span>
                </div>
              </div>

              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </Container>
    </div>
  )
}