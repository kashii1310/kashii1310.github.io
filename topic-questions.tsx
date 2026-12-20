import { ChevronRight } from 'lucide-react'
import type { TopicQuestion } from '@/lib/topic-questions'

export function TopicQuestions({ title, questions }: { title: string; questions: TopicQuestion[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-14 md:px-6" aria-labelledby="topic-questions-heading">
      <div className="flex flex-col gap-2">
        <h2 id="topic-questions-heading" className="text-2xl font-semibold tracking-tight">
          {title} questions &amp; answers
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          Try answering each question yourself first, then reveal the answer to check.
        </p>
      </div>
      <ol className="mt-8 flex flex-col gap-3">
        {questions.map((q, i) => (
          <li key={q.question} className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-start gap-4 px-4 py-4">
              <span className="w-7 shrink-0 pt-0.5 font-mono text-sm text-muted-foreground">{i + 1}.</span>
              <p className="font-medium leading-relaxed text-pretty">{q.question}</p>
            </div>
            <details className="group border-t border-border/70">
              <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-2.5 pl-[3.75rem] font-mono text-xs text-primary hover:text-foreground [&::-webkit-details-marker]:hidden">
                <ChevronRight className="size-3.5 transition-transform group-open:rotate-90" aria-hidden />
                <span className="group-open:hidden">Show answer</span>
                <span className="hidden group-open:inline">Hide answer</span>
              </summary>
              <div className="flex flex-col gap-3 px-4 pb-4 md:pl-[3.75rem]">
                <p className="leading-relaxed text-pretty">{q.answer}</p>
                {q.code && (
                  <pre className="overflow-x-auto rounded-lg bg-terminal p-4 font-mono text-sm leading-relaxed text-terminal-foreground">
                    <code>{q.code}</code>
                  </pre>
                )}
              </div>
            </details>
          </li>
        ))}
      </ol>
    </section>
  )
}
