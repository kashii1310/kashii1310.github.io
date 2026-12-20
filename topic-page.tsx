import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { topics, type TopicSlug } from '@/lib/content'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { TerminalBlock } from '@/components/terminal-block'
import { TopicQuestions } from '@/components/topic-questions'
import { topicQuestions } from '@/lib/topic-questions'

export function TopicPage({ slug }: { slug: TopicSlug }) {
  const topic = topics.find((t) => t.slug === slug)!
  const questions = topicQuestions[slug]
  const others = topics.filter((t) => t.slug !== slug)

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:px-6 md:py-20">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              <span aria-hidden>$ </span>explore {topic.slug}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-5xl">{topic.title}</h1>
            <p className="text-lg leading-relaxed text-pretty text-muted-foreground">{topic.intro}</p>
            {topic.practiceHref && (
              <div>
                <Link href={topic.practiceHref} className={cn(buttonVariants(), 'h-11 px-5 text-base')}>
                  Practice {topic.title} questions
                  <ArrowRight aria-hidden />
                </Link>
              </div>
            )}
          </div>
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <Image
              src={topic.image}
              alt={topic.imageAlt}
              width={800}
              height={800}
              className="aspect-[4/3] w-full object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <h2 className="text-2xl font-semibold tracking-tight">Key concepts</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topic.concepts.map((c) => (
            <article key={c.title} className="flex flex-col gap-2 rounded-xl border border-border bg-card p-6">
              <h3 className="font-semibold">{c.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{c.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14 md:px-6">
        <h2 className="text-2xl font-semibold tracking-tight">{topic.snippetTitle}</h2>
        <div className="mt-6">
          <TerminalBlock title={`${topic.slug}.notes`} code={topic.snippet} />
        </div>
      </section>

      {questions && questions.length > 0 && <TopicQuestions title={topic.title} questions={questions} />}

      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <h2 className="text-xl font-semibold tracking-tight">Keep exploring</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/${o.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-border bg-background px-5 py-4 font-medium hover:border-primary"
                >
                  {o.title}
                  <ArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
