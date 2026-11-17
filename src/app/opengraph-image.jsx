import { ImageResponse } from 'next/og'

export const runtime = 'nodejs'
export const alt = 'SaaSExpo - Next-Gen Software Nexus'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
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
          background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #f1f5f9 100%)',
          padding: '60px 70px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #0071e3 0%, #6366f1 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '32px',
                fontWeight: 'bold',
                boxShadow: '0 8px 24px rgba(0, 113, 227, 0.35)',
              }}
            >
              S
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '32px', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.02em' }}>
                Saas<span style={{ color: '#0071e3' }}>Expo</span>
              </span>
              <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '600', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                The Verified Software Nexus
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 22px',
              borderRadius: '9999px',
              background: 'rgba(255, 255, 255, 0.9)',
              border: '1px solid rgba(56, 189, 248, 0.5)',
              color: '#0369a1',
              fontSize: '15px',
              fontWeight: '700',
              boxShadow: '0 4px 12px rgba(56, 189, 248, 0.15)',
            }}
          >
            ⚡ POWERED BY SAASEXPO
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '1000px' }}>
          <h1
            style={{
              fontSize: '58px',
              fontWeight: '900',
              color: '#0f172a',
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              margin: 0,
            }}
          >
            Discover, Compare & Implement <span style={{ color: '#0071e3' }}>Next-Gen SaaS</span>
          </h1>
          <p
            style={{
              fontSize: '24px',
              color: '#475569',
              lineHeight: 1.4,
              margin: 0,
              maxWidth: '850px',
            }}
          >
            500+ Hand-Curated AI Tools, Verified Pricing & 60-Day Partner Spotlights.
          </p>
        </div>

        {/* Bottom Metrics Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            padding: '20px 32px',
            borderRadius: '24px',
            background: 'rgba(255, 255, 255, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.95)',
            boxShadow: '0 12px 36px rgba(15, 23, 42, 0.06)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '24px' }}>💎</span>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a' }}>Kohinoor Verified</span>
              <span style={{ fontSize: '13px', color: '#64748b' }}>99.8% Trust Quotient</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '24px' }}>👥</span>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a' }}>120K+ Founders</span>
              <span style={{ fontSize: '13px', color: '#64748b' }}>Active Monthly Reach</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '24px' }}>⚡</span>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a' }}>$199 / 60 Days</span>
              <span style={{ fontSize: '13px', color: '#64748b' }}>Guaranteed Partner Tier</span>
            </div>
          </div>

          <div
            style={{
              padding: '10px 24px',
              borderRadius: '9999px',
              background: '#0071e3',
              color: 'white',
              fontSize: '15px',
              fontWeight: '700',
            }}
          >
            saasexpo.org
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
