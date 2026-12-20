import Link from 'next/link'
import { Rocket } from 'lucide-react'

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-foreground">
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Rocket className="size-4" aria-hidden />
      </span>
      <span className="text-lg">
        Tech<span className="text-primary">Nest</span>
      </span>
    </Link>
  )
}
