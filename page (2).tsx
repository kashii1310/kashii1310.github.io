import type { Metadata } from 'next'
import { TopicPage } from '@/components/topic-page'

export const metadata: Metadata = {
  title: 'DevOps',
  description: 'DevOps concepts, pipelines and tools on TechNest.',
}

export default function Page() {
  return <TopicPage slug="devops" />
}
