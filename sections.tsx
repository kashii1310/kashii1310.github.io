import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Code2, Keyboard, ListChecks, SquareTerminal } from 'lucide-react'
import { topics } from '@/lib/content'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <p className="font-mono text-xs uppercase tracking-widest text-primary">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h2>
      {description && <p className="text-lg leading-relaxed text-pretty text-muted-foreground">{description}</p>}
    </div>
  )
}

export function About() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-2 md:px-6">
      <SectionHeading eyebrow="About TechNest" title="A little curiosity can lead to something big." />
      <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
        <p>TechNest is a learning space built around technology and the joy of discovering something new.</p>
        <p>
          {
            "Whether you're exploring cloud computing, learning Linux, writing Python programs, or discovering DevOps, there's always something new to explore."
          }
        </p>
        <p className="font-medium text-foreground">
          The idea is simple: learn at your own pace, experiment with what you discover, and share knowledge along the
          way.
        </p>
      </div>
    </section>
  )
}

export function ExploreGrid() {
  return (
    <section id="explore" className="scroll-mt-20 border-y border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <SectionHeading eyebrow="Explore the tech world" title="Different technologies. Endless possibilities." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((t) => (
            <Link
              key={t.slug}
              href={`/${t.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background transition-colors hover:border-primary"
            >
              <Image
                src={t.image}
                alt={t.imageAlt}
                width={600}
                height={600}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className="text-lg font-semibold">{t.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{t.summary}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  {t.label}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

const practiceCards = [
  {
    icon: SquareTerminal,
    title: 'Linux Practice Zone',
    body: 'Every command has a purpose. Every problem has a solution. How well do you know Linux?',
    cta: 'Practise Linux',
    href: '/practice?topic=linux',
  },
  {
    icon: Code2,
    title: 'Python Practice Zone',
    body: 'Think logically. Write creatively. Let Python do the work.',
    cta: 'Practise Python',
    href: '/practice?topic=python',
  },
  {
    icon: ListChecks,
    title: 'Knowledge Check',
    body: 'Think you know your concepts? Put your knowledge to the test and see where curiosity takes you.',
    cta: 'Take a Quiz',
    href: '/quizzes',
  },
  {
    icon: Keyboard,
    title: 'Typing Master',
    body: 'Speed meets accuracy. Discover how every keystroke can make a difference.',
    cta: 'Start Typing',
    href: '/typing',
  },
]

export function PracticeGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <SectionHeading
        eyebrow="Practice & discover"
        title="Learning doesn't stop at understanding."
        description="It's time to put your knowledge into action."
      />
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {practiceCards.map(({ icon: Icon, ...c }) => (
          <Link
            key={c.title}
            href={c.href}
            className="group flex gap-5 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
              <Icon className="size-6" aria-hidden />
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{c.body}</p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                {c.cta}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function BeyondAndResources() {
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-20 md:grid-cols-2 md:px-6">
      <article className="flex flex-col gap-4 rounded-2xl bg-primary p-8 text-primary-foreground md:p-10">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">Beyond the basics</p>
        <h2 className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">Theory meets real-world thinking.</h2>
        <p className="leading-relaxed text-primary-foreground/85">
          Technology becomes interesting when you start connecting concepts with practical situations. Explore
          real-world scenarios, approach technical problems, experiment with solutions, and discover how different
          technologies work together.
        </p>
        <div className="mt-auto pt-2">
          <Link
            href="/practice?topic=linux&level=5"
            className={cn(buttonVariants({ variant: 'secondary' }), 'h-11 px-5 text-base')}
          >
            Discover More
            <ArrowRight aria-hidden />
          </Link>
        </div>
      </article>
      <article className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-8 md:p-10">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Notes, ideas & resources</p>
        <h2 className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">Knowledge is better when shared.</h2>
        <p className="leading-relaxed text-muted-foreground">
          Explore useful notes, learning resources, technical references, and ideas collected along the way. A place to
          revisit concepts, discover helpful information, and make learning a little easier.
        </p>
        <div className="mt-auto pt-2">
          <Link href="/resources" className={cn(buttonVariants({ variant: 'outline' }), 'h-11 px-5 text-base')}>
            Explore Resources
            <ArrowRight aria-hidden />
          </Link>
        </div>
      </article>
    </section>
  )
}

export function NextDiscovery() {
  return (
    <section className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 py-20 text-center md:px-6">
        <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">{"What's your next discovery?"}</h2>
        <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
          {"There's always something new to learn, another concept to understand, and another idea worth exploring."}
        </p>
        <p className="font-mono text-sm text-primary">Take your time. Follow your curiosity. Keep experimenting.</p>
        <Link href="/quizzes" className={cn(buttonVariants(), 'mt-2 h-11 px-5 text-base')}>
          Test yourself with a quiz
          <ArrowRight aria-hidden />
        </Link>
      </div>
    </section>
  )
}
