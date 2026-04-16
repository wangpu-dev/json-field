'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

interface Tab { id: string; label: string }

interface FieldDemoProps {
  title?:      string
  description?: string
  tabs?:       Tab[]
  children:    React.ReactNode | ((tab: string) => React.ReactNode)
  code?:       string
  className?:  string
}

export function FieldDemo({
  title, description, tabs, children, code, className,
}: FieldDemoProps) {
  const [activeTab, setActiveTab] = useState(tabs?.[0]?.id ?? 'preview')
  const [showCode, setShowCode]   = useState(false)

  const preview = typeof children === 'function' ? children(activeTab) : children

  return (
    <div className={cn('rounded-xl border border-border overflow-hidden bg-card', className)}>
      {/* Demo header */}
      {(title || description) && (
        <div className="px-5 py-4 border-b border-border/60">
          {title      && <h3 className="font-semibold text-foreground text-sm">{title}</h3>}
          {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
        </div>
      )}

      {/* Mode tabs */}
      {tabs && (
        <div className="flex items-center gap-0.5 px-4 pt-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'px-3 py-1.5 text-xs rounded-md font-medium transition-colors',
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Preview area */}
      <div className="p-6 min-h-[80px] flex items-start">
        <div className="w-full max-w-sm">
          {preview}
        </div>
      </div>

      {/* Code toggle */}
      {code && (
        <>
          <div className="border-t border-border/60 px-4 py-2 flex items-center justify-between bg-muted/30">
            <span className="text-xs text-muted-foreground">Source</span>
            <button
              onClick={() => setShowCode(v => !v)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {showCode ? '↑ Hide' : '↓ Show code'}
            </button>
          </div>
          {showCode && (
            <pre className="overflow-x-auto p-4 bg-card border-t border-border/40 text-xs font-mono text-muted-foreground leading-relaxed">
              <code>{code}</code>
            </pre>
          )}
        </>
      )}
    </div>
  )
}

/** Two-column read/edit demo using native HTML inputs (no package deps) */
export function ModeSplitDemo({
  readNode,
  editNode,
  className,
}: {
  readNode: React.ReactNode
  editNode: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('grid grid-cols-2 gap-4', className)}>
      <div className="space-y-1.5">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Read</span>
        <div className="flex items-center">{readNode}</div>
      </div>
      <div className="space-y-1.5">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Edit</span>
        <div className="flex items-center">{editNode}</div>
      </div>
    </div>
  )
}
