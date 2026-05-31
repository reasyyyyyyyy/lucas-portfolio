'use client'
import { PROFILE } from '@/lib/profile'

export function AboutContent() {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'baseline', marginBottom: '16px' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#8fae93', letterSpacing: '0.12em' }}>
          [02]
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '80px', alignItems: 'start' }}>
        {/* Left column */}
        <div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: '#8fae93',
            letterSpacing: '0.16em',
            marginBottom: '24px',
            textTransform: 'uppercase',
          }}>
            ABOUT ─────
          </div>

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.2rem, 5vw, 4.5rem)',
            fontWeight: 900,
            letterSpacing: '0.02em',
            color: '#eef2e6',
            textTransform: 'uppercase',
            lineHeight: 0.95,
            marginBottom: '40px',
          }}>
            {PROFILE.role.split(' · ').map((line, i) => (
              <span key={i} style={{ display: 'block' }}>{line}</span>
            ))}
          </h2>

          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            color: '#c8d8c0',
            lineHeight: 1.8,
            maxWidth: '520px',
            marginBottom: '36px',
          }}>
            {PROFILE.bio}
          </p>

          {/* Skill tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {['After Effects', 'Cinema 4D', 'Blender', 'Three.js / R3F', 'Illustrator', 'InDesign', 'Figma', 'Risograph'].map(tag => (
              <span
                key={tag}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  letterSpacing: '0.12em',
                  color: '#8fae93',
                  border: '1px solid rgba(143,174,147,0.3)',
                  padding: '4px 10px',
                  textTransform: 'uppercase',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Spec sheet card */}
        <div style={{
          background: '#2a4f3d',
          padding: '32px',
          borderTop: '2px solid rgba(255,255,255,0.25)',
        }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            color: '#8fae93',
            letterSpacing: '0.2em',
            marginBottom: '24px',
            textTransform: 'uppercase',
          }}>
            SPEC SHEET
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {PROFILE.spec.map(({ label, value }) => (
              <div
                key={label}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '12px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#8fae93', letterSpacing: '0.12em' }}>
                  {label}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#eef2e6', fontWeight: 500 }}>
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
