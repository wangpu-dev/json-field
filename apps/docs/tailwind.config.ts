import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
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
        secondary: {
          DEFAULT:    'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT:    'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT:    'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT:    'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        success: {
          DEFAULT:    'hsl(var(--success))',
          foreground: 'hsl(var(--success-foreground))',
        },
        warning: {
          DEFAULT:    'hsl(var(--warning))',
          foreground: 'hsl(var(--warning-foreground))',
        },
        card: {
          DEFAULT:    'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT:    'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        // Operator-specific surface tokens
        surface: {
          base: '#0D1117',
          1:    '#161B22',
          2:    '#1C2333',
          3:    '#21262D',
          4:    '#30363D',
        },
        // Operator cyan scale
        cyan: {
          1:    '#0A3D4A',
          2:    '#0C7792',
          3:    '#22D3EE',
          4:    '#67E8F9',
          5:    '#CFFAFE',
        },
      },
      borderRadius: {
        lg:  'var(--radius)',
        md:  'calc(var(--radius) - 2px)',
        sm:  'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        // Operator glow system — matches the cyan glow in the screenshot
        'glow-xs':  '0 0 6px  hsl(188 86% 53% / 0.20)',
        'glow-sm':  '0 0 12px hsl(188 86% 53% / 0.20)',
        'glow-md':  '0 0 24px hsl(188 86% 53% / 0.20), 0 0 8px hsl(188 86% 53% / 0.10)',
        'glow-lg':  '0 0 48px hsl(188 86% 53% / 0.20), 0 0 16px hsl(188 86% 53% / 0.10)',
        // Surface elevation system
        'surface-sm': '0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2)',
        'surface-md': '0 4px 12px rgba(0,0,0,0.4), 0 2px 4px rgba(0,0,0,0.3)',
        'surface-lg': '0 8px 32px rgba(0,0,0,0.5), 0 4px 8px rgba(0,0,0,0.3)',
        // Inset border glow
        'inset-glow': 'inset 0 1px 0 hsl(188 86% 53% / 0.10)',
      },
      backgroundImage: {
        // Grid pattern (used in hero section)
        'grid-pattern':
          'linear-gradient(hsl(var(--border)) 1px,transparent 1px),linear-gradient(90deg,hsl(var(--border)) 1px,transparent 1px)',
        // Cyan gradient (chart gradient)
        'cyan-gradient': 'linear-gradient(180deg, rgba(34,211,238,0.25) 0%, rgba(34,211,238,0) 100%)',
        // Hero radial glow
        'hero-glow':     'radial-gradient(ellipse 80% 50% at 50% -10%, hsl(188 86% 53% / 0.12), transparent)',
      },
      backgroundSize: {
        'grid': '32px 32px',
      },
      keyframes: {
        'fade-in':   { '0%': { opacity: '0', transform: 'translateY(8px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'glow-pulse': { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0.6' } },
        'sparkline':  { '0%': { strokeDashoffset: '100' }, '100%': { strokeDashoffset: '0' } },
      },
      animation: {
        'fade-in':    'fade-in 0.3s ease-out',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
