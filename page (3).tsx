import type { Metadata } from 'next'
import { TopicPage } from '@/components/topic-page'

export const metadata: Metadata = {
  title: 'Linux',
  description: 'Linux notes, essential commands and practice on TechNest.',
}

export default function Page() {
  return <TopicPage slug="linux" />
}
