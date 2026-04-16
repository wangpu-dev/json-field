# json-field

Type-safe, mode-aware field rendering protocol for React.

Built on **shadcn/ui** + **Tailwind CSS** + **Zod**. Inspired by ProField from `@ant-design/pro-components`. No Ant Design. No vendor lock-in.

## Quick Start

```bash
pnpm add @json-field/core
```

```tsx
import { JsonField } from '@json-field/core'

// Read mode
<JsonField valueType="money" mode="read" text={12580.50} />

// Edit mode
<JsonField
  valueType="select"
  mode="edit"
  valueEnum={{ active: { text: 'Active', status: 'success' } }}
  fieldProps={{ value: 'active', onChange: console.log }}
/>
```

## Packages

| Package | Description |
|---|---|
| `@json-field/core` | Field components, protocol layer, Zod schemas |
| `@json-field/docs` | Next.js documentation site |

## Development

```bash
# Install dependencies
pnpm install

# Start docs site
pnpm dev

# Build core package
pnpm --filter @json-field/core build
```

## Architecture

```
json-field/
├── packages/
│   └── core/
│       └── src/
│           ├── schema/          # Zod schemas for all public types
│           ├── context/         # JsonFieldProvider + useJsonFieldContext
│           ├── core/            # createJsonField() + renderPipeline
│           ├── internal/        # fieldMode helpers
│           ├── hooks/           # useFieldFetchData (SWR)
│           ├── utils/           # cn, parseValueEnum, formatters
│           ├── fields/          # 14 built-in field components
│           └── index.ts
└── apps/
    └── docs/                    # Next.js documentation site
```

## Protocol Invariants

1. **Empty-value guard** — null/undefined text renders `emptyText` in read mode
2. **readonly override** — forces read mode display
3. **fieldProps filtering** — protocol keys stripped before UI passthrough
4. **onChange injection** — `value` + `onChange` merged into `fieldProps`
5. **editOnlyMode gate** — Radio/Checkbox only render in strict `edit` mode
6. **render override** — `render/formItemRender` wrap the DOM; invariants apply upstream

## License

MIT
