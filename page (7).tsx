import type { Metadata } from 'next'
import { PageIntro } from '@/components/page-intro'
import { Quiz } from '@/components/quiz/quiz'

export const metadata: Metadata = {
  title: 'Quizzes',
  description: 'Interactive Linux + Python quiz on TechNest. Test your knowledge and see your score instantly.',
}

export default function QuizzesPage() {
  return (
    <>
      <PageIntro
        eyebrow="quiz --start"
        title="Linux + Python Quiz"
        description="10 questions. Pick one answer for each, submit, and see where curiosity takes you."
      />
      <Quiz />
    </>
  )
}
