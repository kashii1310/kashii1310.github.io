import type { Metadata } from 'next'
import { TopicPage } from '@/components/topic-page'

export const metadata: Metadata = {
  title: 'Cloud & AWS',
  description: 'AWS notes, cloud concepts and practical learning on TechNest.',
}

export default function Page() {
  return <TopicPage slug="aws" />
}
