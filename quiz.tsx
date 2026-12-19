'use client'

import { useState } from 'react'
import { Check, RotateCcw, X } from 'lucide-react'
import { quizQuestions } from '@/lib/content'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function scoreMessage(score: number, total: number) {
  const ratio = score / total
  if (ratio === 1) return 'Perfect score. Your curiosity is paying off.'
  if (ratio >= 0.7) return 'Great work — just a few concepts to revisit.'
  if (ratio >= 0.4) return 'Good start. Review the highlighted answers and try again.'
  return 'Every expert started here. Revisit the notes and give it another go.'
}

export function Quiz() {
  const [answers, setAnswers] = useState<(number | null)[]>(() => quizQuestions.map(() => null))
  const [submitted, setSubmitted] = useState(false)

  const answered = answers.filter((a) => a !== null).length
  const total = quizQuestions.length
  const score = answers.reduce<number>((n, a, i) => (a === quizQuestions[i].answer ? n + 1 : n), 0)

  const reset = () => {
    setAnswers(quizQuestions.map(() => null))
    setSubmitted(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <div className="sticky top-16 z-10 -mx-4 flex flex-col gap-2 border-b border-border bg-background/95 px-4 py-4 backdrop-blur md:-mx-6 md:px-6">
        <div className="flex justify-between font-mono text-xs text-muted-foreground">
          <span>Progress</span>
          <span>
            {answered}/{total} answered
          </span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-secondary"
          role="progressbar"
          aria-label="Quiz progress"
          aria-valuenow={answered}
          aria-valuemin={0}
          aria-valuemax={total}
        >
          <div className="h-full bg-primary transition-all" style={{ width: `${(answered / total) * 100}%` }} />
        </div>
      </div>

      {submitted && (
        <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-terminal p-6 text-terminal-foreground md:flex-row md:items-center md:justify-between" role="status">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">Result</p>
            <p className="mt-1 text-3xl font-semibold">
              {score}/{total}
            </p>
            <p className="mt-1 text-sm text-terminal-foreground/80">{scoreMessage(score, total)}</p>
          </div>
          <Button variant="secondary" className="h-11 px-5 text-base" onClick={reset}>
            <RotateCcw aria-hidden />
            Try again
          </Button>
        </div>
      )}

      <form
        className="mt-8 flex flex-col gap-6"
        onSubmit={(e) => {
          e.preventDefault()
          setSubmitted(true)
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
      >
        {quizQuestions.map((q, qi) => (
          <fieldset key={q.question} className="rounded-2xl border border-border bg-card p-6" disabled={submitted}>
            <legend className="sr-only">Question {qi + 1}</legend>
            <p className="font-semibold leading-relaxed">
              <span className="mr-2 font-mono text-primary">{qi + 1}.</span>
              {q.question}
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {q.options.map((opt, oi) => {
                const selected = answers[qi] === oi
                const isCorrect = oi === q.answer
                const showCorrect = submitted && isCorrect
                const showWrong = submitted && selected && !isCorrect
                return (
                  <label
                    key={opt}
                    className={cn(
                      'flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                      !submitted && selected && 'border-primary bg-secondary',
                      !submitted && !selected && 'border-border hover:border-primary/50',
                      showCorrect && 'border-primary bg-primary text-primary-foreground',
                      showWrong && 'border-destructive bg-destructive/10 text-destructive',
                      submitted && !showCorrect && !showWrong && 'border-border opacity-60',
                      submitted && 'cursor-default',
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name={`q-${qi}`}
                        className="sr-only"
                        checked={selected}
                        onChange={() => setAnswers((a) => a.map((v, i) => (i === qi ? oi : v)))}
                      />
                      <span className="font-mono">{opt}</span>
                    </span>
                    {showCorrect && (
                      <>
                        <Check className="size-4" aria-hidden />
                        <span className="sr-only">Correct answer</span>
                      </>
                    )}
                    {showWrong && (
                      <>
                        <X className="size-4" aria-hidden />
                        <span className="sr-only">Your answer, incorrect</span>
                      </>
                    )}
                  </label>
                )
              })}
            </div>
          </fieldset>
        ))}

        {!submitted && (
          <div className="flex flex-col items-start gap-2">
            <Button type="submit" className="h-11 px-6 text-base" disabled={answered < total}>
              Submit quiz
            </Button>
            {answered < total && (
              <p className="text-sm text-muted-foreground">Answer all {total} questions to submit.</p>
            )}
          </div>
        )}
      </form>
    </section>
  )
}
