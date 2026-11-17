import { ImageResponse } from 'next/og'
import { supabase } from '@/utils/supabase/supabase'

export const runtime = 'nodejs'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image({ params }) {
  const resolvedParams = await params
  const taskSlug = resolvedParams?.task

  let taskName = 'Workflow Solutions'
  if (taskSlug) {
    const { data } = await supabase
      .from('tasks')
      .select('name')
      .eq('slug', taskSlug)
      .single()
    if (data?.name) taskName = data.name
  }

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #f8fafc 0%, #edf2f7 50%, #f1f5f9 100%)',
          padding: '60px 70px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #0071e3 0%, #6366f1 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '28px',
                fontWeight: 'bold',
              }}
            >
              S
            </div>
            <span style={{ fontSize: '26px', fontWeight: '800', color: '#0f172a' }}>
              Saas<span style={{ color: '#0071e3' }}>Expo</span>
            </span>
          </div>

          <div
            style={{
              padding: '8px 20px',
              borderRadius: '9999px',
              background: '#0071e3',
              color: 'white',
              fontSize: '13px',
              fontWeight: '700',
              textTransform: 'uppercase',
            }}
          >
            Workflow Solutions
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <span style={{ fontSize: '18px', fontWeight: '700', color: '#0071e3', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Curated Workflow Stack
          </span>
          <h1 style={{ fontSize: '64px', fontWeight: '900', color: '#0f172a', margin: 0, letterSpacing: '-0.02em' }}>
            Verified Tools for <span style={{ color: '#0071e3' }}>{taskName}</span>
          </h1>
          <p style={{ fontSize: '22px', color: '#475569', margin: 0, maxWidth: '900px' }}>
            Accelerate your operations with benchmarked, top-rated tools built specifically for {taskName.toLowerCase()}.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            padding: '16px 28px',
            borderRadius: '20px',
            background: 'white',
            border: '1px solid #e2e8f0',
          }}
        >
          <span style={{ fontSize: '15px', color: '#64748b', fontWeight: '600' }}>
            ⚡ Powered by SaaSExpo • Independent Software Audits
          </span>
          <span style={{ fontSize: '15px', color: '#0071e3', fontWeight: '700', fontFamily: 'monospace' }}>
            saasexpo.org/tasks/{taskSlug}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
