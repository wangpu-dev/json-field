import { Header }  from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-screen-xl mx-auto px-4 md:px-6 flex gap-10">
        <Sidebar />
        <main className="flex-1 min-w-0 py-10">
          <article className="prose-custom max-w-3xl">
            {children}
          </article>
        </main>
      </div>
    </div>
  )
}
