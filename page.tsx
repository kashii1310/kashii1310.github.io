import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageIntro } from '@/components/page-intro'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'About',
  description: 'About TechNest — a learning space for curious minds exploring technology.',
}

const principles = [
  { title: 'Learn', body: 'Understand concepts at your own pace, from fundamentals to real-world scenarios.' },
  { title: 'Experiment', body: 'Try commands, write code and test ideas. Mistakes are part of the process.' },
  { title: 'Build', body: 'Turn what you learn into something real — scripts, servers, pipelines and projects.' },
  { title: 'Share', body: 'Knowledge grows when shared. Notes and resources are collected along the way.' },
]

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="about technest"
        title="A little curiosity can lead to something big."
        description="TechNest is a learning space built around technology and the joy of discovering something new."
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 md:grid-cols-2 md:px-6">
        <div className="flex flex-col gap-4 text-lg leading-relaxed text-muted-foreground">
          <p>
            {
              "Whether you're exploring cloud computing, learning Linux, writing Python programs, or discovering DevOps, there's always something new to explore."
            }
          </p>
          <p>
            Each technology has its own dedicated page, while the practice zones, quizzes and Typing Master are
            interactive — so you can explore, test yourself and improve on your own terms.
          </p>
          <div className="pt-2">
            <Link href="/" className={cn(buttonVariants(), 'h-11 px-5 text-base')}>
              Start exploring
              <ArrowRight aria-hidden />
            </Link>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {principles.map((p) => (
            <li key={p.title} className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5">
              <span className="font-mono text-sm text-primary">{p.title.toLowerCase()}()</span>
              <span className="text-sm leading-relaxed text-muted-foreground">{p.body}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
