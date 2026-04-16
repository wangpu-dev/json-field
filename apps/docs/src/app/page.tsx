import Link from 'next/link'
import { Header } from '@/components/layout/Header'

// ─── Mini sparkline SVG (matches screenshot teal chart) ─────────────────────
const Sparkline = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 80 24" fill="none" className={`text-primary ${className}`}>
    <defs>
      <linearGradient id="sf" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.4"/>
        <stop offset="100%" stopColor="currentColor" stopOpacity="0"/>
      </linearGradient>
    </defs>
    <path d="M0 18 C10 18,12 10,20 10 C28 10,30 16,38 14 C46 12,50 6,58 8 C66 10,70 6,80 4"
      stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <path d="M0 18 C10 18,12 10,20 10 C28 10,30 16,38 14 C46 12,50 6,58 8 C66 10,70 6,80 4 L80 24 L0 24 Z"
      fill="url(#sf)"/>
  </svg>
)

// ─── Status dot ─────────────────────────────────────────────────────────────
const StatusDot = ({ status }: { status: 'success' | 'warning' | 'error' | 'muted' }) => {
  const colors = {
    success: 'bg-success',
    warning: 'bg-warning',
    error:   'bg-destructive',
    muted:   'bg-muted-foreground',
  }
  return <span className={`inline-block w-1.5 h-1.5 rounded-full flex-none ${colors[status]}`} />
}

// ─── Chip / Badge  ──────────────────────────────────────────────────────────
const Chip = ({ children, variant = 'default' }: { children: React.ReactNode; variant?: 'default' | 'primary' | 'success' }) => {
  const s = {
    default: 'bg-secondary text-muted-foreground border-border',
    primary: 'bg-primary/10 text-primary border-primary/20',
    success: 'bg-success/10 text-success border-success/20',
  }[variant]
  return (
    <span className={`inline-flex items-center border rounded px-1.5 py-0.5 text-[10px] font-medium font-mono ${s}`}>
      {children}
    </span>
  )
}

// ─── Table row ──────────────────────────────────────────────────────────────
const TableRow = ({
  name, cpu, status, selected = false
}: { name: string; cpu: string; status: 'success' | 'warning' | 'muted'; selected?: boolean }) => (
  <div className={`flex items-center px-4 py-2 gap-3 text-xs border-b border-border/50 ${selected ? 'bg-primary/5 border-l-2 border-l-primary' : 'hover:bg-muted/30'}`}>
    <div className={`w-3 h-3 rounded-sm border flex-none ${selected ? 'bg-primary/30 border-primary/50' : 'border-border'}`} />
    <span className={`flex-1 font-mono truncate ${selected ? 'text-foreground' : 'text-muted-foreground'}`}>{name}</span>
    <Sparkline className="w-14 h-4 flex-none opacity-80" />
    <span className="font-mono text-[10px] text-muted-foreground w-8 text-right">{cpu}</span>
    <StatusDot status={status} />
  </div>
)

// ─── Area chart skeleton ─────────────────────────────────────────────────────
const AreaChart = () => (
  <div className="w-full h-28 relative">
    <svg viewBox="0 0 340 80" fill="none" className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0"/>
        </linearGradient>
      </defs>
      {/* Grid lines */}
      {[20, 40, 60].map(y => (
        <line key={y} x1="0" y1={y} x2="340" y2={y} stroke="#21262D" strokeWidth="1"/>
      ))}
      {/* Chart path */}
      <path
        d="M0 60 C20 60,25 45,50 40 C75 35,80 50,110 45 C140 40,150 25,180 28 C210 31,220 42,250 38 C280 34,290 20,340 18"
        stroke="#22D3EE" strokeWidth="1.5" fill="none" strokeLinecap="round"
      />
      <path
        d="M0 60 C20 60,25 45,50 40 C75 35,80 50,110 45 C140 40,150 25,180 28 C210 31,220 42,250 38 C280 34,290 20,340 18 L340 80 L0 80 Z"
        fill="url(#cg)"
      />
    </svg>
    <div className="absolute bottom-0 left-0 right-0 flex justify-between px-1">
      {['21:20','21:30','21:40','21:50','22:00','22:10'].map(t => (
        <span key={t} className="text-[9px] text-muted-foreground font-mono">{t}</span>
      ))}
    </div>
  </div>
)

// ─── Dashboard preview (mimics the screenshot layout) ────────────────────────
function DashboardPreview() {
  return (
    <div className="relative rounded-xl overflow-hidden border border-border shadow-surface-lg shadow-glow-md">
      {/* Window bar */}
      <div className="flex items-center justify-between px-3 py-2 bg-surface-1 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-destructive/60"/>
            <span className="w-2.5 h-2.5 rounded-full bg-warning/60"/>
            <span className="w-2.5 h-2.5 rounded-full bg-success/60"/>
          </div>
          <span className="text-[10px] text-muted-foreground font-mono ml-2">json-field · Field Explorer</span>
        </div>
        <div className="flex items-center gap-1">
          <Chip variant="primary">v0.1</Chip>
        </div>
      </div>

      {/* Body */}
      <div className="flex h-[380px] bg-background">
        {/* Left sidebar */}
        <div className="w-36 bg-card border-r border-border flex-none py-3">
          {/* Nav section */}
          <div className="px-3 mb-3">
            <div className="flex items-center gap-1.5 text-primary">
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                <path d="M2 2h5v5H2zm7 0h5v5H9zm-7 7h5v5H2zm7 0h5v5H9z"/>
              </svg>
              <span className="text-xs font-semibold tracking-tight">json-field</span>
            </div>
          </div>
          <div className="space-y-0.5 px-2">
            {[
              { label: 'Overview',  active: false },
              { label: 'Fields',    active: true  },
              { label: 'Schema',    active: false },
              { label: 'Hooks',     active: false },
            ].map(item => (
              <div key={item.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded text-[11px] cursor-pointer ${
                  item.active ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.label}
              </div>
            ))}
          </div>
          <div className="mt-3 px-3">
            <p className="text-[9px] uppercase tracking-wider text-muted-foreground/60 font-semibold mb-1">Value Types</p>
          </div>
          <div className="space-y-0.5 px-2">
            {['text','digit','select','switch','date'].map(vt => (
              <div key={vt} className="flex items-center gap-1.5 px-2 py-1 text-[10px] text-muted-foreground hover:text-foreground cursor-pointer font-mono">
                {vt}
              </div>
            ))}
          </div>
        </div>

        {/* Table panel */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Table header */}
          <div className="flex items-center px-4 py-2.5 border-b border-border bg-card/50">
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5 text-muted-foreground">
                <rect x="1" y="3" width="14" height="10" rx="1.5"/>
                <path d="M1 6h14"/>
                <path d="M5 6v7"/>
              </svg>
              <span className="text-xs font-semibold text-foreground">Fields</span>
              <Chip>14 items</Chip>
            </div>
          </div>
          {/* Column headers */}
          <div className="flex items-center px-4 py-1.5 gap-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground border-b border-border/40">
            <div className="w-3 h-3 flex-none"/>
            <span className="flex-1">Name</span>
            <span className="w-14 text-center">Trend</span>
            <span className="w-8 text-right">CPU</span>
            <span className="w-3"/>
          </div>
          {/* Rows */}
          <div className="flex-1 overflow-hidden">
            <TableRow name="FieldText"       cpu="0.015" status="success" />
            <TableRow name="FieldDigit"      cpu="0.010" status="success" selected />
            <TableRow name="FieldSelect"     cpu="0.025" status="warning" />
            <TableRow name="FieldSwitch"     cpu="0.005" status="success" />
            <TableRow name="FieldRadio"      cpu="0.020" status="muted"   />
            <TableRow name="FieldCheckbox"   cpu="0.018" status="success" />
            <TableRow name="FieldDatePicker" cpu="0.030" status="warning" />
            <TableRow name="FieldCode"       cpu="0.060" status="muted"   />
          </div>
        </div>

        {/* Detail panel */}
        <div className="w-52 bg-card border-l border-border flex-none p-4 space-y-4 overflow-y-auto">
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-1">FieldDigit</h3>
            <div className="flex gap-1.5">
              <Chip variant="primary">read</Chip>
              <Chip variant="success">edit</Chip>
            </div>
          </div>

          {/* Mini chart */}
          <AreaChart />

          {/* Detail kv */}
          <div className="space-y-2.5 text-[10px]">
            {[
              { label: 'valueType',  value: 'digit',  type: 'cyan' },
              { label: 'mode',       value: 'edit',   type: 'green' },
              { label: 'precision',  value: '2',      type: 'default' },
              { label: 'emptyText',  value: '"-"',    type: 'default' },
            ].map(({ label, value, type }) => (
              <div key={label} className="flex justify-between gap-2">
                <span className="text-muted-foreground">{label}</span>
                <code className={`font-mono truncate ${type === 'cyan' ? 'text-primary' : type === 'green' ? 'text-success' : 'text-foreground'}`}>
                  {value}
                </code>
              </div>
            ))}
          </div>

          {/* Live preview */}
          <div className="space-y-1.5">
            <p className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">Preview</p>
            <div className="space-y-1.5">
              <div>
                <p className="text-[9px] text-muted-foreground mb-0.5">read</p>
                <span className="font-mono text-xs tabular-nums text-foreground">1,234,567</span>
              </div>
              <div>
                <p className="text-[9px] text-muted-foreground mb-0.5">edit</p>
                <div className="flex h-6 rounded border border-input bg-secondary items-center px-2">
                  <span className="font-mono text-[10px] text-foreground">1234567</span>
                  <div className="flex-1"/>
                  <div className="w-px h-3 bg-primary animate-pulse"/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Feature cards ───────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
        <path d="M10 2L2 7v6l8 5 8-5V7l-8-5z"/><path d="M10 12v5M2 7l8 5 8-5"/>
      </svg>
    ),
    title: 'Mode-aware',
    desc: 'read / edit / update — 同一组件三态切换。',
  },
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
        <path d="M9 2H5a1 1 0 00-1 1v14a1 1 0 001 1h10a1 1 0 001-1V7l-4-5z"/><path d="M9 2v5h5"/>
      </svg>
    ),
    title: 'Zod Protocol',
    desc: '每个公共类型均有 Zod schema — 推断、校验、文档三合一。',
  },
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
        <circle cx="10" cy="10" r="8"/><path d="M10 6v4l3 3"/>
      </svg>
    ),
    title: 'Remote valueEnum',
    desc: '配置对象 / 懒加载函数 / request prop — SWR 缓存统一管理。',
  },
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
        <rect x="2" y="3" width="16" height="14" rx="2"/><path d="M7 8h6M7 12h4"/>
      </svg>
    ),
    title: 'Blueprint tokens',
    desc: 'Operator Dark 配色 + GitHub dark 基底，开发者工具专属视觉。',
  },
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
        <path d="M4 17l4-4m0 0l4-4m-4 4l-4-4m8 4l4-4M8 7l2-2 2 2"/>
      </svg>
    ),
    title: 'Tree-shakeable',
    desc: 'ESM 57KB，按需导入单字段。无 Ant Design，无 Moment.js。',
  },
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
        <circle cx="10" cy="10" r="3"/><path d="M10 2v2M10 16v2M2 10h2M16 10h2"/>
      </svg>
    ),
    title: 'valueTypeMap',
    desc: '全局注册自定义 valueType，任意字段接入统一协议。',
  },
]

// ─── Code block in hero ──────────────────────────────────────────────────────
const HeroCode = () => (
  <div className="rounded-lg border border-border bg-card overflow-hidden">
    <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/30">
      <div className="flex gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-destructive/60"/>
        <span className="w-2.5 h-2.5 rounded-full bg-warning/60"/>
        <span className="w-2.5 h-2.5 rounded-full bg-success/60"/>
      </div>
      <span className="text-[10px] text-muted-foreground font-mono">App.tsx</span>
    </div>
    <pre className="p-4 text-[11px] font-mono leading-5 overflow-auto">
{[
  { t: 'comment',  v: '// One component · three modes' },
  { t: 'keyword',  v: 'import' },
  { t: 'normal',   v: ' { JsonField } ' },
  { t: 'keyword',  v: 'from' },
  { t: 'string',   v: ' "@json-field/core"' },
  { t: 'break' },
  { t: 'break' },
  { t: 'comment',  v: '// Read: formatted display' },
  { t: 'break' },
  { t: 'tag',      v: '<JsonField' },
  { t: 'break' },
  { t: 'attr',     v: '  valueType' },
  { t: 'normal',   v: '=' },
  { t: 'string',   v: '"select"' },
  { t: 'break' },
  { t: 'attr',     v: '  mode' },
  { t: 'normal',   v: '=' },
  { t: 'string',   v: '"read"' },
  { t: 'break' },
  { t: 'attr',     v: '  text' },
  { t: 'normal',   v: '=' },
  { t: 'string',   v: '"active"' },
  { t: 'break' },
  { t: 'attr',     v: '  valueEnum' },
  { t: 'normal',   v: '={ STATUS_MAP }' },
  { t: 'break' },
  { t: 'tag',      v: '/>' },
  { t: 'break' },
  { t: 'break' },
  { t: 'comment',  v: '// Edit: interactive input' },
  { t: 'break' },
  { t: 'tag',      v: '<JsonField' },
  { t: 'attr',     v: ' mode' },
  { t: 'normal',   v: '=' },
  { t: 'string',   v: '"edit"' },
  { t: 'break' },
  { t: 'comment',  v: '  // Remote enum — zero fetch code' },
  { t: 'break' },
  { t: 'attr',     v: '  valueEnum' },
  { t: 'normal',   v: '={{ ' },
  { t: 'cyan',     v: 'type' },
  { t: 'normal',   v: ": " },
  { t: 'string',   v: "'remote'" },
  { t: 'normal',   v: ", " },
  { t: 'cyan',     v: 'url' },
  { t: 'normal',   v: ": " },
  { t: 'string',   v: "'/api/dict'" },
  { t: 'normal',   v: ' }}' },
  { t: 'break' },
  { t: 'tag',      v: '/>' },
].map((seg, i) => {
  if (seg.t === 'break') return <br key={i}/>
  const colors: Record<string, string> = {
    comment: 'text-muted-foreground/60',
    keyword: 'text-primary',
    string:  'text-success',
    attr:    'text-warning',
    tag:     'text-primary/70',
    cyan:    'text-primary',
    normal:  'text-foreground/90',
  }
  return <span key={i} className={colors[seg.t] ?? 'text-foreground'}>{seg.v}</span>
})}
    </pre>
  </div>
)

// ─── Stat pill ────────────────────────────────────────────────────────────────
const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="text-center">
    <p className="text-2xl font-bold text-foreground font-mono">{value}</p>
    <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
  </div>
)

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-5 h-5 rounded bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-[9px]">JF</span>
          </div>
          <span className="text-sm text-muted-foreground font-mono">json-field</span>
          <span className="text-xs text-muted-foreground/50">© 2026 · MIT</span>
        </div>
        <div className="flex items-center gap-5 text-xs text-muted-foreground">
          {[
            { label: 'Docs',       href: '/docs/installation' },
            { label: 'Fields',     href: '/docs/fields/text' },
            { label: 'API',        href: '/docs/api/json-field' },
            { label: 'Protocol',   href: '/docs/protocol' },
            { label: 'Changelog',  href: '/docs/changelog' },
          ].map(({ label, href }) => (
            <Link key={href} href={href} className="hover:text-foreground transition-colors">{label}</Link>
          ))}
          <a href="https://github.com/json-field/json-field" target="_blank" rel="noopener noreferrer"
            className="hover:text-foreground transition-colors">GitHub</a>
        </div>
      </div>
    </footer>
  )
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden">
          {/* Grid + radial glow */}
          <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid opacity-[0.04]" />
          <div className="pointer-events-none absolute inset-0 bg-hero-glow" />

          <div className="relative max-w-screen-xl mx-auto px-4 md:px-6 pt-20 pb-12">
            <div className="flex flex-col lg:flex-row gap-10 items-start">
              {/* Left copy */}
              <div className="flex-1 min-w-0 space-y-6 lg:pt-4">
                {/* Tag line */}
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1">
                  <StatusDot status="success" />
                  <span className="text-xs text-primary font-medium font-mono">v0.1 alpha · open source</span>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight leading-tight text-balance">
                  Type-safe field rendering{' '}
                  <span className="text-primary">protocol</span>{' '}
                  for React
                </h1>

                <p className="text-base text-muted-foreground leading-relaxed max-w-lg">
                  A single <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded text-foreground">&lt;JsonField&gt;</code> renders
                  read, edit, and update modes for 25+ value types.
                  Built on <span className="text-foreground font-medium">shadcn/ui</span>,{' '}
                  <span className="text-foreground font-medium">Tailwind</span>, and{' '}
                  <span className="text-foreground font-medium">Zod</span>.
                  No Ant Design.
                </p>

                {/* CTA row */}
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/docs/installation"
                    className="inline-flex items-center gap-2 rounded-md px-4 py-2 bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors shadow-glow-sm"
                  >
                    Get Started
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                      <path d="M3 8h10M9 4l4 4-4 4"/>
                    </svg>
                  </Link>
                  <Link
                    href="/docs/fields/text"
                    className="inline-flex items-center gap-2 rounded-md px-4 py-2 border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors"
                  >
                    Browse Fields
                  </Link>
                </div>

                {/* Install snippet */}
                <div className="inline-flex items-center gap-3 rounded-md border border-border bg-card px-4 py-2 text-xs font-mono text-muted-foreground">
                  <span className="text-primary select-none">$</span>
                  <span className="text-foreground">pnpm add @json-field/core</span>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-8 pt-2">
                  <Stat value="25+" label="valueTypes" />
                  <div className="w-px h-8 bg-border" />
                  <Stat value="57KB" label="ESM bundle" />
                  <div className="w-px h-8 bg-border" />
                  <Stat value="6" label="protocol rules" />
                </div>
              </div>

              {/* Right — code preview */}
              <div className="w-full lg:w-[420px] flex-none">
                <HeroCode />
              </div>
            </div>
          </div>
        </section>

        {/* ── Dashboard Preview ─────────────────────────────────────────────── */}
        <section className="max-w-screen-xl mx-auto px-4 md:px-6 pb-12">
          <p className="text-xs text-muted-foreground font-mono text-center mb-4 uppercase tracking-widest">
            Field Explorer — interactive preview
          </p>
          <DashboardPreview />
        </section>

        {/* ── Features ─────────────────────────────────────────────────────── */}
        <section className="max-w-screen-xl mx-auto px-4 md:px-6 py-16 border-t border-border">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground">What makes it different</h2>
            <p className="text-sm text-muted-foreground mt-1">A rendering protocol, not a component library</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden">
            {FEATURES.map((f) => (
              <div key={f.title}
                className="bg-background p-5 hover:bg-card transition-colors group"
              >
                <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center text-primary mb-3 group-hover:bg-primary/20 transition-colors">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-sm text-foreground mb-1">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── ValueType grid ────────────────────────────────────────────────── */}
        <section className="max-w-screen-xl mx-auto px-4 md:px-6 py-16 border-t border-border">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-foreground">Built-in valueTypes</h2>
              <p className="text-sm text-muted-foreground mt-0.5">全部支持读 / 编辑两态，通过 <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">valueTypeMap</code> 无限扩展。</p>
            </div>
            <Chip variant="primary">25+</Chip>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              'text','textarea','password','code','jsonCode',
              'digit','digitRange','money','percent','second','progress','rate','slider',
              'date','dateWeek','dateMonth','dateQuarter','dateYear','dateTime','fromNow',
              'dateRange','dateWeekRange','dateMonthRange','dateQuarterRange','dateYearRange','dateTimeRange',
              'time','timeRange',
              'select','checkbox','radio','radioButton','switch','cascader','treeSelect','segmented',
              'image','avatar','color','option','index','indexBorder',
            ].map((vt) => (
              <code
                key={vt}
                className="font-mono text-[11px] px-2 py-1 rounded border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all cursor-default"
              >
                {vt}
              </code>
            ))}
          </div>
        </section>

        {/* ── Protocol Invariants ───────────────────────────────────────────── */}
        <section className="max-w-screen-xl mx-auto px-4 md:px-6 py-16 border-t border-border">
          <div className="max-w-3xl">
            <h2 className="text-xl font-bold text-foreground mb-1">Six protocol invariants</h2>
            <p className="text-sm text-muted-foreground mb-8">
              Every field component must honor these rules. They apply upstream of all render overrides.
            </p>
            <div className="space-y-2">
              {[
                { id: '01', title: 'Empty-value guard',      desc: 'Nullish/empty text → emptyText (default "-") in read mode.' },
                { id: '02', title: 'readonly override',       desc: 'readonly=true forces read mode regardless of mode prop.' },
                { id: '03', title: 'fieldProps filtering',    desc: 'Protocol keys stripped before forwarding to UI component.' },
                { id: '04', title: 'onChange injection',      desc: 'value + onChange merged into fieldProps automatically.' },
                { id: '05', title: 'editOnlyMode gate',       desc: 'Radio/Checkbox only activate on mode="edit", not "update".' },
                { id: '06', title: 'render override safety',  desc: 'render/formItemRender receives (text, props, defaultDom).' },
              ].map((inv) => (
                <div key={inv.id} className="flex items-start gap-4 p-4 rounded-lg border border-border hover:border-primary/30 hover:bg-card transition-all group">
                  <span className="font-mono text-xs text-primary/50 group-hover:text-primary transition-colors pt-0.5 flex-none">{inv.id}</span>
                  <div>
                    <p className="font-semibold text-sm text-foreground">{inv.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{inv.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
