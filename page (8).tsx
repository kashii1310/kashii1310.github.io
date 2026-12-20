import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PageIntro } from '@/components/page-intro'
import { resources, topics } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Resources',
  description: 'Notes, references and useful links for AWS, Linux, Python and DevOps.',
}

export default function ResourcesPage() {
  return (
    <>
      <PageIntro
        eyebrow="cat resources.md"
        title="Notes, ideas & resources"
        description="Knowledge is better when shared. A place to revisit concepts, discover helpful information, and make learning a little easier."
      />
      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <h2 className="text-2xl font-semibold tracking-tight">TechNest notes</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/${t.slug}`}
                className="flex h-full flex-col gap-2 rounded-xl border border-border bg-card p-5 hover:border-primary"
              >
                <span className="font-semibold">{t.title} notes</span>
                <span className="text-sm leading-relaxed text-muted-foreground">
                  {t.concepts.length} key concepts and a quick reference.
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {resources.map((group) => (
          <div key={group.group} className="mt-14">
            <h2 className="text-2xl font-semibold tracking-tight">{group.group}</h2>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {group.items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-5 hover:border-primary"
                  >
                    <span className="flex flex-col gap-1">
                      <span className="font-medium">{item.title}</span>
                      <span className="text-sm text-muted-foreground">{item.note}</span>
                    </span>
                    <ArrowUpRight className="size-5 shrink-0 text-primary" aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  )
}
