import type { Metadata } from 'next'
import { TopicPage } from '@/components/topic-page'

export const metadata: Metadata = {
  title: 'Python',
  description: 'Python concepts, examples and practice on TechNest.',
}

export default function Page() {
  return <TopicPage slug="python" />
}
