import { Hero } from '@/components/home/hero'
import { About, BeyondAndResources, ExploreGrid, NextDiscovery, PracticeGrid } from '@/components/home/sections'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <ExploreGrid />
      <PracticeGrid />
      <BeyondAndResources />
      <NextDiscovery />
    </>
  )
}
