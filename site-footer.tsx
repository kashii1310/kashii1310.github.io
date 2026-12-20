import Link from 'next/link'
import { navLinks } from '@/lib/content'
import { Logo } from '@/components/logo'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 md:flex-row md:justify-between md:px-6">
        <div className="flex max-w-sm flex-col gap-3">
          <Logo />
          <p className="font-medium text-foreground">Where curiosity meets technology.</p>
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            Learn. Experiment. Build. Share.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            A growing space for technology, learning, and discovery.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
