import type { Metadata } from 'next'
import { PageIntro } from '@/components/page-intro'
import { TypingTest } from '@/components/typing/typing-test'
import { typingLessons, typingTips } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Typing Master',
  description: 'Typing lessons, practice paragraphs and 1, 3 and 5-minute WPM challenges on TechNest.',
}

export default function TypingPage() {
  return (
    <>
      <PageIntro
        eyebrow="typing --master"
        title="Typing Master"
        description="Improve typing accuracy, consistency and speed through daily practice. Choose a passage, pick a mode, and start typing."
      />
      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <TypingTest />
      </section>

      <section className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 md:grid-cols-[1.4fr_1fr] md:px-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Typing lessons</h2>
            <ol className="mt-6 grid gap-2 sm:grid-cols-2">
              {typingLessons.map((l) => (
                <li key={l.lesson} className="flex items-center gap-4 rounded-xl border border-border bg-background px-4 py-3">
                  <span className="font-mono text-sm text-primary">{String(l.lesson).padStart(2, '0')}</span>
                  <span className="text-sm">{l.skill}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Common mistakes</h2>
            <ul className="mt-6 flex flex-col gap-3">
              {typingTips.map((tip) => (
                <li key={tip} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
