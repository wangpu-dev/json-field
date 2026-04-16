import { CodeBlock }  from '@/components/code/CodeBlock'
import { Callout }    from '@/components/ui/Callout'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Bundle Size' }

export default function BundleSizePage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">Bundle Size</h1>
        <p className="text-muted-foreground text-base leading-relaxed">
          json-field 的设计目标之一是最小化打包体积。以下策略帮助你控制最终 bundle。
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">当前体积（v0.1）</h2>
        <div className="rounded-lg border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/60 border-b border-border">
                <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">入口</th>
                <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">格式</th>
                <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">大小（raw）</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {[
                { entry: 'dist/index.mjs', format: 'ESM', size: '~57 KB' },
                { entry: 'dist/index.js',  format: 'CJS', size: '~66 KB' },
                { entry: 'dist/index.d.ts', format: 'DTS', size: '~40 KB' },
              ].map(row => (
                <tr key={row.entry} className="hover:bg-muted/30">
                  <td className="px-4 py-2.5"><code className="font-mono text-xs">{row.entry}</code></td>
                  <td className="px-4 py-2.5 text-muted-foreground text-xs">{row.format}</td>
                  <td className="px-4 py-2.5 font-mono text-xs">{row.size}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground">gzip 后约 ~18 KB（不含 peerDependencies）。</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">按需导入单个字段</h2>
        <p className="text-sm text-muted-foreground">
          如果你只需要部分字段，直接按路径导入，bundler 会 tree-shake 掉其他所有组件：
        </p>
        <CodeBlock
          language="ts"
          code={`// 只打包 FieldText + FieldSelect，其余字段不进 bundle
import FieldText   from "@json-field/core/dist/fields/FieldText"
import FieldSelect from "@json-field/core/dist/fields/FieldSelect"`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">没有哪些重依赖</h2>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {[
            '❌ antd — 整个 Ant Design 组件库',
            '❌ @ant-design/icons — 图标库',
            '❌ moment.js — 日期库（使用轻量 date-fns）',
            '❌ lodash — 工具库',
            '✓  zod — 协议层必须，已做 tree-shaking',
            '✓  swr — 远端 fetch 缓存，按需使用',
            '✓  date-fns — 仅导入用到的函数',
            '✓  tailwind-merge + clsx — 合计 <5 KB',
          ].map((item, i) => (
            <li key={i} className={`flex items-start gap-2 ${item.startsWith('✓') ? 'text-success' : 'text-muted-foreground'}`}>
              <span className="flex-none mt-0.5">{item.startsWith('✓') ? '✓' : '✗'}</span>
              <span>{item.slice(2)}</span>
            </li>
          ))}
        </ul>
      </section>

      <Callout variant="tip" title="与 ProField 对比">
        <code>@ant-design/pro-components</code> 完整引入约 900KB+ (含 antd)，
        json-field 核心约 57KB (ESM)，gzip 后 ~18KB。
      </Callout>
    </div>
  )
}
