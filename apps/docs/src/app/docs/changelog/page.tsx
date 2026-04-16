import { Badge } from '@/components/ui/Badge'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Changelog' }

const RELEASES = [
  {
    version: '0.1.0',
    date:    '2026-04-17',
    type:    'alpha',
    items: [
      { type: 'feat', text: 'Initial release of @json-field/core' },
      { type: 'feat', text: 'createJsonField() factory with dual renderRead/renderEdit strategy' },
      { type: 'feat', text: 'JsonFieldProvider with valueTypeMap for custom field registration' },
      { type: 'feat', text: '14 built-in field components: Text, TextArea, Password, Digit, Money, Percent, Progress, Select, Switch, Radio, Checkbox, DatePicker, RangePicker, Code' },
      { type: 'feat', text: 'Zod schemas for all public types (JsonFieldPropsSchema, BuiltinValueTypeSchema, etc.)' },
      { type: 'feat', text: 'Blueprint Design token → Tailwind CSS variable mapping (light + dark)' },
      { type: 'feat', text: 'useFieldFetchData hook with SWR caching, debounce, and keyword search' },
      { type: 'feat', text: 'Six protocol invariants documented and enforced in renderPipeline.tsx' },
      { type: 'feat', text: 'pickFieldProps() to filter protocol keys before UI component passthrough' },
      { type: 'feat', text: 'isReadMode / isEditOrUpdateMode / isEditOnlyMode mode guard helpers' },
    ],
  },
]

const TYPE_STYLES: Record<string, string> = {
  feat:     'primary',
  fix:      'success',
  breaking: 'danger',
  chore:    'default',
  docs:     'accent',
}

export default function ChangelogPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">Changelog</h1>
        <p className="text-muted-foreground text-sm">All notable changes to json-field.</p>
      </div>

      <div className="space-y-8">
        {RELEASES.map((release) => (
          <div key={release.version} className="space-y-4">
            <div className="flex items-center gap-3 pb-2 border-b border-border">
              <h2 className="text-lg font-bold text-foreground font-mono">v{release.version}</h2>
              <Badge variant={release.type === 'alpha' ? 'warning' : 'success'}>
                {release.type}
              </Badge>
              <span className="text-xs text-muted-foreground ml-auto">{release.date}</span>
            </div>
            <ul className="space-y-2">
              {release.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Badge variant={TYPE_STYLES[item.type] as any ?? 'default'} className="mt-0.5 flex-none">
                    {item.type}
                  </Badge>
                  <span className="text-sm text-muted-foreground leading-relaxed">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
