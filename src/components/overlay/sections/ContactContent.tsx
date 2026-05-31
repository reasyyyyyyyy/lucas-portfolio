'use client'
import { PROFILE } from '@/lib/profile'

export function ContactContent() {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ marginBottom: '16px' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#8fae93', letterSpacing: '0.12em' }}>
          [03]
        </span>
      </div>

      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        color: '#8fae93',
        letterSpacing: '0.16em',
        marginBottom: '48px',
        textTransform: 'uppercase',
      }}>
        CONTACT ─────
      </div>

      {/* Giant email */}
      <a
        href={`mailto:${PROFILE.email}`}
        className="overlay-focus"
        style={{
          display: 'block',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 5vw, 4.5rem)',
          fontWeight: 900,
          letterSpacing: '0.02em',
          color: '#eef2e6',
          textDecoration: 'none',
          textTransform: 'uppercase',
          lineHeight: 1,
          marginBottom: '60px',
          cursor: 'none',
          position: 'relative',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget
          el.style.color = '#ffffff'
          const line = el.querySelector('.email-line') as HTMLElement | null
          if (line) line.style.width = '100%'
        }}
        onMouseLeave={e => {
          const el = e.currentTarget
          el.style.color = '#eef2e6'
          const line = el.querySelector('.email-line') as HTMLElement | null
          if (line) line.style.width = '0%'
        }}
      >
        {PROFILE.email}
        <span
          className="email-line"
          style={{
            position: 'absolute',
            bottom: '-4px',
            left: 0,
            width: '0%',
            height: '2px',
            background: '#ffffff',
            transition: 'width 0.3s ease',
            display: 'block',
          }}
        />
      </a>

      {/* Social links */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '80px' }}>
        {PROFILE.socials.map(({ label, url }) => (
          <a
            key={label}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="overlay-focus"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              letterSpacing: '0.14em',
              color: '#8fae93',
              textDecoration: 'none',
              padding: '10px 0',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              cursor: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget
              el.style.color = '#eef2e6'
              const arrow = el.querySelector('.arrow') as HTMLElement | null
              if (arrow) { arrow.style.transform = 'translateX(6px)'; arrow.style.opacity = '1' }
            }}
            onMouseLeave={e => {
              const el = e.currentTarget
              el.style.color = '#8fae93'
              const arrow = el.querySelector('.arrow') as HTMLElement | null
              if (arrow) { arrow.style.transform = 'translateX(0)'; arrow.style.opacity = '0.4' }
            }}
          >
            <span>{label}</span>
            <span
              className="arrow"
              style={{
                opacity: 0.4,
                transition: 'transform 0.25s ease, opacity 0.25s',
              }}
            >
              →
            </span>
          </a>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '10px',
        color: '#8fae93',
        letterSpacing: '0.1em',
        opacity: 0.6,
      }}>
        © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
      </div>
    </div>
  )
}
