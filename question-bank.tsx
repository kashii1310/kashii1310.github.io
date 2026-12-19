'use client'

import { useState } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import { linuxQuestions, pythonQuestions } from '@/lib/content'
import { linuxAnswers, pythonAnswers } from '@/lib/practice-answers'
import { cn } from '@/lib/utils'

type TopicKey = 'linux' | 'python'

const banks = { linux: linuxQuestions, python: pythonQuestions }
const answers = { linux: linuxAnswers, python: pythonAnswers }
const levelLabels = ['All levels', 'Level 1', 'Level 2', 'Level 3', 'Level 4', 'Level 5']

export function QuestionBank({ initialTopic, initialLevel }: { initialTopic: TopicKey; initialLevel: number }) {
  const [topic, setTopic] = useState<TopicKey>(initialTopic)
  const [level, setLevel] = useState(initialLevel)
  const [done, setDone] = useState<Record<string, boolean>>({})

  const bank = banks[topic]
  const visible = level === 0 ? bank : bank.filter((l) => l.level === level)
  const total = bank.reduce((n, l) => n + l.questions.length, 0)
  const completed = Object.keys(done).filter((k) => k.startsWith(topic) && done[k]).length

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div role="tablist" aria-label="Topic" className="inline-flex w-fit rounded-xl border border-border bg-card p-1">
          {(['linux', 'python'] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={topic === t}
              onClick={() => setTopic(t)}
              className={cn(
                'rounded-lg px-5 py-2 text-sm font-medium transition-colors',
                topic === t ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {t === 'linux' ? 'Linux' : 'Python'} Practice
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2 md:min-w-64">
          <div className="flex justify-between font-mono text-xs text-muted-foreground">
            <span>Practised</span>
            <span>
              {completed}/{total}
            </span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-secondary"
            role="progressbar"
            aria-label="Questions practised"
            aria-valuenow={completed}
            aria-valuemin={0}
            aria-valuemax={total}
          >
            <div className="h-full bg-accent transition-all" style={{ width: `${(completed / total) * 100}%` }} />
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter by level">
        {levelLabels.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={level === i}
            onClick={() => setLevel(i)}
            className={cn(
              'rounded-full border px-4 py-1.5 font-mono text-xs transition-colors',
              level === i
                ? 'border-foreground bg-foreground text-background'
                : 'border-border bg-card text-muted-foreground hover:text-foreground',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-12">
        {visible.map((lvl) => (
          <div key={lvl.level}>
            <h2 className="flex items-baseline gap-3 text-xl font-semibold">
              <span className="font-mono text-sm text-primary">Level {lvl.level}</span>
              {lvl.title}
            </h2>
            <ol className="mt-4 grid gap-2">
              {lvl.questions.map((q, qi) => {
                const number = (lvl.level - 1) * 10 + qi + 1
                const key = `${topic}-${number}`
                const checked = !!done[key]
                const answer = answers[topic][number - 1]
                return (
                  <li
                    key={key}
                    className={cn(
                      'rounded-xl border bg-card transition-colors',
                      checked ? 'border-primary/40 bg-secondary/60' : 'border-border',
                    )}
                  >
                    <div className="flex items-start gap-4 p-4">
                      <label className="flex shrink-0 cursor-pointer items-center">
                        <input
                          type="checkbox"
                          className="peer sr-only"
                          checked={checked}
                          onChange={() => setDone((d) => ({ ...d, [key]: !d[key] }))}
                        />
                        <span className="sr-only">Mark question {number} as practised</span>
                        <span
                          className={cn(
                            'mt-0.5 flex size-5 items-center justify-center rounded-md border peer-focus-visible:ring-2 peer-focus-visible:ring-ring',
                            checked ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-background',
                          )}
                          aria-hidden
                        >
                          {checked && <Check className="size-3.5" />}
                        </span>
                      </label>
                      <span className="w-8 shrink-0 font-mono text-sm text-muted-foreground">{number}.</span>
                      <span className={cn('flex-1 leading-relaxed', checked && 'text-muted-foreground')}>{q}</span>
                    </div>
                    {answer && (
                      <details className="group border-t border-border/70">
                        <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-2.5 pl-[4.5rem] font-mono text-xs text-primary hover:text-foreground [&::-webkit-details-marker]:hidden">
                          <ChevronRight className="size-3.5 transition-transform group-open:rotate-90" aria-hidden />
                          <span className="group-open:hidden">Show answer</span>
                          <span className="hidden group-open:inline">Hide answer</span>
                        </summary>
                        <div className="flex flex-col gap-3 px-4 pb-4 md:pl-[4.5rem]">
                          <p className="leading-relaxed text-pretty">{answer.text}</p>
                          {answer.code && (
                            <pre className="overflow-x-auto rounded-lg bg-terminal p-4 font-mono text-sm leading-relaxed text-terminal-foreground">
                              <code>{answer.code}</code>
                            </pre>
                          )}
                        </div>
                      </details>
                    )}
                  </li>
                )
              })}
            </ol>
          </div>
        ))}
      </div>
    </section>
  )
}
