'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

interface CodeBlockProps {
  code:      string
  language?: string
  filename?: string
  className?: string
}

export function CodeBlock({ code, language = 'tsx', filename, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={cn('group relative rounded-lg border border-border overflow-hidden', className)}>
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-card border-b border-border/60">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400/70" />
            <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
            <span className="w-3 h-3 rounded-full bg-green-400/70" />
          </div>
          {filename && (
            <span className="text-xs text-muted-foreground font-mono ml-2">{filename}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground font-mono">{language}</span>
          <button
            onClick={copy}
            className={cn(
              'text-xs px-2 py-0.5 rounded border transition-all',
              copied
                ? 'border-success/50 text-success bg-success/10'
                : 'border-border text-muted-foreground hover:text-foreground hover:border-foreground/30',
            )}
          >
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
      </div>
      {/* Code content */}
      <pre className="overflow-x-auto p-4 bg-card text-sm leading-relaxed">
        <code className="font-mono text-foreground/90 text-xs">{code}</code>
      </pre>
    </div>
  )
}

export function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded-md text-foreground border border-border/60">
      {children}
    </code>
  )
}
