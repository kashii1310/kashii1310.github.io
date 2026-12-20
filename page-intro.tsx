export function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  children?: React.ReactNode
}) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-14 md:px-6 md:py-20">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          <span aria-hidden>$ </span>
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-5xl">{title}</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">{description}</p>
        {children}
      </div>
    </section>
  )
}
