export function TerminalBlock({ title, code }: { title: string; code: string }) {
  return (
    <figure className="overflow-hidden rounded-xl bg-terminal text-terminal-foreground">
      <figcaption className="flex items-center gap-2 border-b border-terminal-foreground/10 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-accent" aria-hidden />
        <span className="size-2.5 rounded-full bg-terminal-foreground/30" aria-hidden />
        <span className="size-2.5 rounded-full bg-terminal-foreground/30" aria-hidden />
        <span className="ml-2 font-mono text-xs text-terminal-foreground/70">{title}</span>
      </figcaption>
      <pre className="overflow-x-auto p-5 font-mono text-sm leading-relaxed">
        <code>{code}</code>
      </pre>
    </figure>
  )
}
