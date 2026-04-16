import { cn } from '@/lib/utils'

interface PropRow {
  name:         string
  type:         string
  default?:     string
  description:  string
  required?:    boolean
}

interface PropTableProps {
  rows:       PropRow[]
  className?: string
}

export function PropTable({ rows, className }: PropTableProps) {
  return (
    <div className={cn('rounded-lg border border-border overflow-hidden text-sm', className)}>
      <table className="w-full">
        <thead>
          <tr className="bg-muted/60 border-b border-border">
            <th className="text-left px-4 py-3 font-semibold text-xs text-muted-foreground uppercase tracking-wider">Prop</th>
            <th className="text-left px-4 py-3 font-semibold text-xs text-muted-foreground uppercase tracking-wider">Type</th>
            <th className="text-left px-4 py-3 font-semibold text-xs text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Default</th>
            <th className="text-left px-4 py-3 font-semibold text-xs text-muted-foreground uppercase tracking-wider">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/50">
          {rows.map((row) => (
            <tr key={row.name} className="hover:bg-muted/30 transition-colors">
              <td className="px-4 py-3 align-top">
                <div className="flex items-center gap-1.5">
                  <code className="font-mono text-xs text-foreground font-medium">{row.name}</code>
                  {row.required && (
                    <span className="text-[10px] text-destructive font-semibold">*</span>
                  )}
                </div>
              </td>
              <td className="px-4 py-3 align-top">
                <code className="font-mono text-xs text-accent break-all">{row.type}</code>
              </td>
              <td className="px-4 py-3 align-top hidden lg:table-cell">
                {row.default != null ? (
                  <code className="font-mono text-xs text-muted-foreground">{row.default}</code>
                ) : (
                  <span className="text-muted-foreground/40 text-xs">—</span>
                )}
              </td>
              <td className="px-4 py-3 align-top text-muted-foreground text-xs leading-relaxed">{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
