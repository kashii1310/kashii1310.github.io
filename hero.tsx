import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const lines = [
  { prompt: true, text: 'whoami' },
  { prompt: false, text: 'a curious mind' },
  { prompt: true, text: 'ls ~/technest' },
  { prompt: false, text: 'aws/  linux/  python/  devops/  practice/  quizzes/' },
  { prompt: true, text: 'technest --learn --explore --experiment --build' },
  { prompt: false, text: 'Curiosity loaded. Ready when you are.' },
]

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:px-6 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div className="flex flex-col gap-6">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Where curiosity meets technology</p>
          <h1 className="text-5xl font-semibold tracking-tight text-balance md:text-6xl">
            Learn. Explore. <span className="text-primary">Experiment.</span> Build.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            {
              "Technology is more than just learning concepts. It's about exploring ideas, solving problems, experimenting with possibilities, and turning curiosity into something meaningful."
            }
          </p>
          <p className="max-w-xl leading-relaxed text-pretty text-muted-foreground">
            Welcome to TechNest — a space for curious minds to explore technology, discover new skills, practise what
            they learn, and grow together.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="#explore" className={cn(buttonVariants(), 'h-11 px-5 text-base')}>
              Explore TechNest
              <ArrowRight aria-hidden />
            </Link>
            <Link href="/linux" className={cn(buttonVariants({ variant: 'outline' }), 'h-11 px-5 text-base')}>
              Start Learning
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl bg-terminal text-terminal-foreground shadow-xl shadow-primary/10">
          <div className="flex items-center gap-2 border-b border-terminal-foreground/10 px-4 py-3">
            <span className="size-3 rounded-full bg-accent" aria-hidden />
            <span className="size-3 rounded-full bg-terminal-foreground/30" aria-hidden />
            <span className="size-3 rounded-full bg-terminal-foreground/30" aria-hidden />
            <span className="ml-2 font-mono text-xs text-terminal-foreground/60">guest@technest: ~</span>
          </div>
          <div className="flex flex-col gap-2 p-6 font-mono text-sm leading-relaxed md:text-base" aria-label="Terminal welcome">
            {lines.map((line, i) => (
              <p
                key={i}
                className="animate-in fade-in slide-in-from-bottom-1 fill-mode-both duration-500"
                style={{ animationDelay: `${300 + i * 450}ms` }}
              >
                {line.prompt ? (
                  <>
                    <span className="text-accent" aria-hidden>
                      {'$ '}
                    </span>
                    {line.text}
                  </>
                ) : (
                  <span className="text-terminal-foreground/70">{line.text}</span>
                )}
              </p>
            ))}
            <p
              className="animate-in fade-in fill-mode-both"
              style={{ animationDelay: `${300 + lines.length * 450}ms` }}
              aria-hidden
            >
              <span className="text-accent">$ </span>
              <span className="inline-block h-5 w-2.5 translate-y-1 animate-pulse bg-accent" />
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
