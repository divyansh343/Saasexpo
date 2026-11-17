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
  const toolSlug = resolvedParams?.tool

  let tool = null
  if (toolSlug) {
    const { data } = await supabase
      .from('tools')
      .select('title, headline, short_description, pricing_type, verified, stars, flames, categories(name)')
      .eq('slug', toolSlug)
      .single()
    tool = data
  }

  const title = tool?.title || 'Featured Software'
  const headline = tool?.headline || tool?.short_description || 'Next-gen verified SaaS application.'
  const categoryName = tool?.categories?.name || 'SaaS Tool'
  const pricingType = tool?.pricing_type || 'Freemium'
  const stars = tool?.stars || 5
  const flames = tool?.flames || 120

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
          background: 'linear-gradient(135deg, #fafbfc 0%, #edf2f7 50%, #f8fafc 100%)',
          padding: '60px 70px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top Header */}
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
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '26px', fontWeight: '800', color: '#0f172a' }}>
                Saas<span style={{ color: '#0071e3' }}>Expo</span>
              </span>
              <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 'bold', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Verified Software Review
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 20px',
              borderRadius: '9999px',
              background: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid rgba(56, 189, 248, 0.5)',
              color: '#0369a1',
              fontSize: '14px',
              fontWeight: '700',
              boxShadow: '0 2px 10px rgba(56, 189, 248, 0.15)',
            }}
          >
            ⚡ POWERED BY SAASEXPO
          </div>
        </div>

        {/* Center: Tool Identity & Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '1050px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span
              style={{
                padding: '6px 16px',
                borderRadius: '9999px',
                background: '#0071e3',
                color: 'white',
                fontSize: '14px',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              {categoryName}
            </span>
            <span
              style={{
                padding: '6px 16px',
                borderRadius: '9999px',
                background: 'rgba(15, 23, 42, 0.06)',
                color: '#0f172a',
                fontSize: '14px',
                fontWeight: '700',
                textTransform: 'uppercase',
                fontFamily: 'monospace',
              }}
            >
              {pricingType}
            </span>
          </div>

          <h1
            style={{
              fontSize: '64px',
              fontWeight: '900',
              color: '#0f172a',
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              margin: 0,
            }}
          >
            {title}
          </h1>

          <p
            style={{
              fontSize: '24px',
              color: '#475569',
              lineHeight: 1.4,
              margin: 0,
              maxWidth: '900px',
            }}
          >
            {headline}
          </p>
        </div>

        {/* Bottom Bar: Stats & Trust Badges */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            padding: '18px 30px',
            borderRadius: '24px',
            background: 'rgba(255, 255, 255, 0.9)',
            border: '1px solid rgba(255, 255, 255, 0.95)',
            boxShadow: '0 12px 36px rgba(15, 23, 42, 0.05)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '20px' }}>⭐</span>
              <span style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a' }}>{stars}.0 / 5.0</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '20px' }}>🔥</span>
              <span style={{ fontSize: '18px', fontWeight: '800', color: '#ea580c' }}>{flames} Flames</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '20px' }}>💎</span>
              <span style={{ fontSize: '18px', fontWeight: '700', color: '#0369a1' }}>Kohinoor Verified</span>
            </div>
          </div>

          <div
            style={{
              fontSize: '15px',
              fontWeight: '700',
              color: '#64748b',
              fontFamily: 'monospace',
            }}
          >
            saasexpo.org/tools/{toolSlug}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
