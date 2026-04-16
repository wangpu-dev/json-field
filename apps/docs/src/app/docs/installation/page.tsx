import { CodeBlock } from '@/components/code/CodeBlock'
import { Callout }   from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Installation' }

export default function InstallationPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">Installation</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          json-field ships as a single package. It requires React 18+, Tailwind CSS, and Zod as peer dependencies.
        </p>
      </div>

      {/* Package manager tabs */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Install package</h2>
        <CodeBlock
          code="pnpm add @json-field/core"
          language="bash"
          filename="Terminal"
        />
        <CodeBlock
          code="npm install @json-field/core"
          language="bash"
          filename="Terminal (npm)"
        />
        <CodeBlock
          code="yarn add @json-field/core"
          language="bash"
          filename="Terminal (yarn)"
        />
      </div>

      {/* Peer deps */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Peer dependencies</h2>
        <p className="text-muted-foreground text-sm">These must already be installed in your project:</p>
        <CodeBlock
          code={`pnpm add react react-dom tailwindcss zod swr date-fns`}
          language="bash"
        />
      </div>

      {/* Tailwind setup */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Configure Tailwind</h2>
        <p className="text-muted-foreground text-sm">
          Add the package source to your <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">tailwind.config.ts</code> content paths
          so that field component classes are scanned:
        </p>
        <CodeBlock
          language="ts"
          filename="tailwind.config.ts"
          code={`import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{ts,tsx}',
    // Scan json-field components
    './node_modules/@json-field/core/dist/**/*.{js,mjs}',
  ],
  theme: {
    extend: {
      colors: {
        border:      'hsl(var(--border))',
        input:       'hsl(var(--input))',
        ring:        'hsl(var(--ring))',
        background:  'hsl(var(--background))',
        foreground:  'hsl(var(--foreground))',
        primary: {
          DEFAULT:    'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        muted: {
          DEFAULT:    'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        // ... rest of Blueprint token colors
      },
    },
  },
}
export default config`}
        />
      </div>

      {/* CSS variables */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">CSS variables</h2>
        <p className="text-muted-foreground text-sm">
          Copy the Blueprint token mapping into your global CSS file:
        </p>
        <CodeBlock
          language="css"
          filename="globals.css"
          code={`@layer base {
  :root {
    --background:   0 0% 100%;
    --foreground:   215 28% 12%;
    --primary:      211 100% 46%;
    --primary-foreground: 0 0% 100%;
    --muted:        210 16% 93%;
    --muted-foreground: 210 16% 50%;
    --border:       209 28% 85%;
    --input:        209 28% 80%;
    --ring:         211 100% 46%;
    --radius:       0.375rem;
    /* ... see full token list in the Blueprint Tokens doc */
  }
  .dark {
    --background:   215 28% 10%;
    --foreground:   220 17% 96%;
    /* ... */
  }
}`}
        />
      </div>

      <Callout variant="tip" title="Using shadcn/ui?">
        If your project already uses shadcn/ui, its CSS variables are compatible with json-field's token convention.
        Just add the missing <code>--success</code>, <code>--warning</code>, and <code>--accent</code> variables.
      </Callout>
    </div>
  )
}
