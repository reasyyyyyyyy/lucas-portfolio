'use client'
import { PROFILE } from '@/lib/profile'

export function NoWebGL() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--concrete-200)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ maxWidth: '680px', padding: '40px', width: '100%' }}>
        {/* Name */}
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 4vw, 3.5rem)',
          fontWeight: 900,
          color: '#2b2b26',
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
          lineHeight: 1,
          marginBottom: '8px',
        }}>
          {PROFILE.name}
        </div>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '12px',
          color: '#6b6456',
          letterSpacing: '0.1em',
          marginBottom: '48px',
        }}>
          {PROFILE.role} · {PROFILE.location}
        </div>

        {/* Flat mat (CSS) */}
        <div style={{
          background: '#3a6b53',
          padding: '32px',
          marginBottom: '40px',
          backgroundImage: `
            repeating-linear-gradient(rgba(255,255,255,0.15) 0px, transparent 1px, transparent 24px),
            repeating-linear-gradient(90deg, rgba(255,255,255,0.15) 0px, transparent 1px, transparent 24px)
          `,
        }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            color: '#8fae93',
            letterSpacing: '0.14em',
            marginBottom: '20px',
            textTransform: 'uppercase',
          }}>
            WEBGL NOT AVAILABLE — STATIC VIEW
          </div>
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            {['WORK', 'ABOUT', 'CONTACT'].map(section => (
              <a
                key={section}
                href={`#${section.toLowerCase()}`}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '20px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: '#eef2e6',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                }}
              >
                {section} →
              </a>
            ))}
          </div>
        </div>

        {/* Email */}
        <a
          href={`mailto:${PROFILE.email}`}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '14px',
            color: '#2b2b26',
            letterSpacing: '0.06em',
            textDecoration: 'underline',
          }}
        >
          {PROFILE.email}
        </a>
      </div>
    </div>
  )
}
