'use client'
import { PROJECTS } from '@/lib/projects'
import type { Project } from '@/types/scene'

function SectionHeader({ index, label, count }: { index: string; label: string; count?: number }) {
  return (
    <div className="flex items-center gap-4 mb-12">
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#8fae93', letterSpacing: '0.12em' }}>
        [{index}]
      </span>
      <h1 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(2rem, 4vw, 3.5rem)',
        fontWeight: 900,
        letterSpacing: '0.04em',
        color: '#eef2e6',
        textTransform: 'uppercase',
        lineHeight: 1,
      }}>
        {label}
      </h1>
      {count !== undefined && (
        <>
          <div style={{ flex: 1, height: '1px', background: 'rgba(238,242,230,0.18)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#8fae93' }}>
            {count} PROJECTS
          </span>
        </>
      )}
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      style={{
        gridColumn: `span ${project.gridSpan}`,
        background: '#457b60',
        padding: '0',
        overflow: 'hidden',
        position: 'relative',
        cursor: 'none',
        transition: 'transform 0.25s ease',
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)' }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none' }}
    >
      {/* Thumbnail */}
      <div style={{
        aspectRatio: '16/10',
        background: '#315c47',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '13px',
          fontWeight: 700,
          letterSpacing: '0.1em',
          color: 'rgba(238,242,230,0.35)',
          textTransform: 'uppercase',
        }}>
          {project.title}
        </div>
      </div>
      {/* Meta */}
      <div style={{ padding: '16px 18px 18px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: '6px',
        }}>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '15px',
            fontWeight: 700,
            letterSpacing: '0.06em',
            color: '#eef2e6',
            textTransform: 'uppercase',
            margin: 0,
          }}>
            {project.title}
          </h3>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#8fae93' }}>
            {project.year}
          </span>
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#8fae93', marginBottom: '8px', letterSpacing: '0.08em' }}>
          {project.type} · {project.tags.join(', ')}
        </div>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#c8d8c0', lineHeight: 1.6, margin: 0 }}>
          {project.description}
        </p>
      </div>
    </div>
  )
}

export function WorkContent() {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <SectionHeader index="01" label="SELECTED WORK" count={PROJECTS.length} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '12px' }}>
        {PROJECTS.map(p => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </div>
  )
}
