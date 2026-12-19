'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { RotateCcw, Shuffle, Trophy } from 'lucide-react'
import { typingLessons, typingParagraphs } from '@/lib/content'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const sources = [
  ...typingParagraphs.map((p) => ({ id: p.id, label: p.level, texts: p.texts })),
  ...typingLessons.map((l) => ({ id: `lesson-${l.lesson}`, label: `Lesson ${l.lesson} — ${l.skill}`, texts: [l.text] })),
]

function shuffleWords(text: string) {
  const words = text.split(' ')
  for (let i = words.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[words[i], words[j]] = [words[j], words[i]]
  }
  return words.join(' ')
}

// Paragraph levels rotate through their pool; single-text lessons get a fresh word order instead.
function pickNewText(texts: string[], current: string) {
  if (texts.length === 1) {
    let next = shuffleWords(texts[0])
    for (let tries = 0; next === current && tries < 5; tries++) next = shuffleWords(texts[0])
    return next
  }
  const others = texts.filter((t) => t !== current)
  return others[Math.floor(Math.random() * others.length)]
}

const modes = [
  { id: 'practice', label: 'Practice', seconds: 0 },
  { id: '1m', label: '1 min', seconds: 60 },
  { id: '3m', label: '3 min', seconds: 180 },
  { id: '5m', label: '5 min', seconds: 300 },
] as const

type ModeId = (typeof modes)[number]['id']

export function TypingTest() {
  const [sourceId, setSourceId] = useState(sources[0].id)
  const [baseText, setBaseText] = useState(sources[0].texts[0])
  const [passageCount, setPassageCount] = useState(1)
  const [modeId, setModeId] = useState<ModeId>('practice')
  const [typed, setTyped] = useState('')
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [now, setNow] = useState(0)
  const [finished, setFinished] = useState(false)
  const [best, setBest] = useState<{ wpm: number; accuracy: number } | null>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const mode = modes.find((m) => m.id === modeId)!
  const source = sources.find((s) => s.id === sourceId)!
  // Timed challenges repeat the passage so fast typists never run out of text.
  const target = useMemo(
    () => (mode.seconds ? Array.from({ length: 12 }, () => baseText).join(' ') : baseText),
    [baseText, mode.seconds],
  )

  const correct = useMemo(() => {
    let n = 0
    for (let i = 0; i < typed.length; i++) if (typed[i] === target[i]) n++
    return n
  }, [typed, target])

  const elapsedMs = startedAt ? Math.max(now - startedAt, 0) : 0
  const elapsedSec = mode.seconds ? Math.min(elapsedMs / 1000, mode.seconds) : elapsedMs / 1000
  const accuracy = typed.length ? Math.round((correct / typed.length) * 100) : 0
  const wpm = elapsedSec > 1 ? Math.round(correct / 5 / (elapsedSec / 60)) : 0
  const remaining = mode.seconds ? Math.max(mode.seconds - Math.floor(elapsedSec), 0) : null
  const running = startedAt !== null && !finished

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(id)
  }, [running])

  const finish = (finalWpm: number, finalAccuracy: number) => {
    setFinished(true)
    setBest((b) => (!b || finalWpm > b.wpm ? { wpm: finalWpm, accuracy: finalAccuracy } : b))
  }

  useEffect(() => {
    if (running && mode.seconds && elapsedSec >= mode.seconds) finish(wpm, accuracy)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, elapsedSec, mode.seconds])

  const reset = (nextSource = sourceId, nextMode: ModeId = modeId) => {
    if (nextSource !== sourceId) {
      setBaseText(sources.find((s) => s.id === nextSource)!.texts[0])
      setPassageCount(1)
    }
    setSourceId(nextSource)
    setModeId(nextMode)
    setTyped('')
    setStartedAt(null)
    setNow(0)
    setFinished(false)
    inputRef.current?.focus()
  }

  const newPassage = () => {
    setBaseText(pickNewText(source.texts, baseText))
    setPassageCount((n) => n + 1)
    reset()
  }

  const onType = (value: string) => {
    if (finished) return
    const next = value.slice(0, target.length)
    const t = Date.now()
    if (!startedAt) setStartedAt(t)
    setNow(t)
    setTyped(next)
    if (next.length === target.length) {
      let c = 0
      for (let i = 0; i < next.length; i++) if (next[i] === target[i]) c++
      const secs = (t - (startedAt ?? t)) / 1000
      finish(secs > 1 ? Math.round(c / 5 / (secs / 60)) : 0, Math.round((c / next.length) * 100))
    }
  }

  const visibleTarget = mode.seconds ? target.slice(0, Math.max(typed.length + 160, 220)) : target

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-[1fr_auto]">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Passage
          <select
            value={sourceId}
            onChange={(e) => reset(e.target.value)}
            className="h-11 rounded-lg border border-input bg-card px-3 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <optgroup label="Practice paragraphs">
              {sources.slice(0, 3).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Typing lessons">
              {sources.slice(3).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </optgroup>
          </select>
        </label>
        <div className="flex flex-col gap-2 text-sm font-medium">
          <span id="mode-label">Mode</span>
          <div role="radiogroup" aria-labelledby="mode-label" className="inline-flex rounded-lg border border-border bg-card p-1">
            {modes.map((m) => (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={modeId === m.id}
                onClick={() => reset(sourceId, m.id)}
                className={cn(
                  'rounded-md px-3 py-1.5 font-mono text-xs transition-colors',
                  modeId === m.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: 'WPM', value: wpm },
          { label: 'Accuracy', value: `${accuracy}%` },
          { label: 'Correct characters', value: correct },
          { label: remaining !== null ? 'Time left' : 'Time', value: `${remaining ?? Math.floor(elapsedSec)}s` },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-4">
            <dt className="text-xs text-muted-foreground">{s.label}</dt>
            <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="rounded-2xl bg-terminal p-6 text-terminal-foreground">
        <div className="mb-4 flex items-center justify-between gap-4 border-b border-terminal-foreground/10 pb-3">
          <span className="font-mono text-xs text-terminal-foreground/60">
            {source.label} · {source.texts.length > 1 ? `passage ${passageCount}` : `drill ${passageCount}`}
          </span>
          <button
            type="button"
            onClick={newPassage}
            className="inline-flex items-center gap-2 rounded-md border border-terminal-foreground/20 px-3 py-1.5 font-mono text-xs text-terminal-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <Shuffle className="size-3.5" aria-hidden />
            New passage
          </button>
        </div>
        <p className="font-mono text-lg leading-loose break-words" aria-label="Text to type" aria-live="polite">
          {visibleTarget.split('').map((ch, i) => {
            const state = i < typed.length ? (typed[i] === ch ? 'ok' : 'bad') : i === typed.length ? 'cursor' : 'todo'
            return (
              <span
                key={i}
                className={cn(
                  state === 'ok' && 'text-accent',
                  state === 'bad' && 'rounded-sm bg-destructive/80 text-terminal-foreground',
                  state === 'cursor' && 'border-b-2 border-accent',
                  state === 'todo' && 'text-terminal-foreground/50',
                )}
              >
                {ch}
              </span>
            )
          })}
        </p>
      </div>

      <label className="flex flex-col gap-2 text-sm font-medium">
        Type here
        <textarea
          ref={inputRef}
          value={typed}
          onChange={(e) => onType(e.target.value)}
          onPaste={(e) => e.preventDefault()}
          disabled={finished}
          rows={4}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          placeholder={mode.seconds ? 'The timer starts on your first keystroke…' : 'Start typing the passage above…'}
          className="rounded-xl border border-input bg-card p-4 font-mono text-base leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button variant="outline" className="h-11 px-5 text-base" onClick={() => reset()}>
          <RotateCcw aria-hidden />
          Reset typing practice
        </Button>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Trophy className="size-4 text-accent" aria-hidden />
          Personal best this session:{' '}
          <span className="font-mono font-semibold text-foreground">
            {best ? `${best.wpm} WPM · ${best.accuracy}%` : '—'}
          </span>
        </p>
      </div>

      {finished && (
        <div role="status" className="rounded-xl border border-primary/30 bg-secondary p-5">
          <p className="font-semibold">Finished!</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            You typed {wpm} words per minute at {accuracy}% accuracy. Accuracy first, speed follows.
          </p>
          <Button className="mt-4" onClick={newPassage}>
            <Shuffle aria-hidden />
            Try a new passage
          </Button>
        </div>
      )}
    </div>
  )
}
