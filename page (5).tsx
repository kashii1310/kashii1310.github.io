import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageIntro } from '@/components/page-intro'
import { QuestionBank } from '@/components/practice/question-bank'
import { dailyChallenge } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Practice',
  description: '100 Linux and Python practice questions, from beginner to real-world scenarios, plus a daily practice challenge.',
}

export default async function PracticePage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string; level?: string }>
}) {
  const { topic, level } = await searchParams
  const initialTopic = topic === 'python' ? 'python' : 'linux'
  const parsedLevel = Number(level)
  const initialLevel = Number.isInteger(parsedLevel) && parsedLevel >= 1 && parsedLevel <= 5 ? parsedLevel : 0

  return (
    <>
      <PageIntro
        eyebrow="practice --zone"
        title="Practice question banks"
        description="50 Linux and 50 Python questions across five levels, from fundamentals to real-world scenarios. Work through them, mark what you've practised, and come back for more."
      />
      <QuestionBank key={`${initialTopic}-${initialLevel}`} initialTopic={initialTopic} initialLevel={initialLevel} />

      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Daily practice challenge</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">A little every day.</h2>
          <div className="mt-8 overflow-hidden rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Day
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Task
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    <span className="sr-only">Link</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {dailyChallenge.map((d) => (
                  <tr key={d.day} className="border-t border-border bg-background">
                    <th scope="row" className="px-5 py-3 font-mono font-medium">
                      {d.day}
                    </th>
                    <td className="px-5 py-3 text-muted-foreground">{d.task}</td>
                    <td className="px-5 py-3 text-right">
                      <Link href={d.href} className="inline-flex items-center gap-1 font-medium text-primary hover:underline">
                        Go
                        <ArrowRight className="size-4" aria-hidden />
                        <span className="sr-only">to {d.task}</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
