import { useState } from 'react'
import { ArrowRight, Check, RotateCcw } from 'lucide-react'
import Badge from './components/Badge'
import Button from './components/Button'
import Card from './components/Card'
import Container from './components/Container'
import Input from './components/Input'

const palette = ['Ivory', 'Sage', 'Forest', 'Charcoal', 'Sand']
const sample = 'Welcome to Luméra'

function Palette() {
  const theme = getComputedStyle(document.documentElement)
  return (
    <section aria-label="Colour palette">
      <ul className="grid border border-sand sm:grid-cols-5">
        {palette.map((name) => {
          const token = '--color-' + name.toLowerCase()
          const dark = name === 'Forest' || name === 'Charcoal'
          return (
            <li key={name} style={{ backgroundColor: `var(${token})` }}
              className={`flex items-center justify-between px-5 py-3 sm:min-h-40 sm:flex-col sm:items-start sm:py-5 ${dark ? 'text-ivory' : 'text-charcoal'}`}>
              <span className="font-serif text-2xl font-semibold">{name}</span>
              <span className="text-xs tracking-widest uppercase">{theme.getPropertyValue(token)}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default function DesignSystem() {
  const [draft, setDraft] = useState('')
  const [headline, setHeadline] = useState(sample)
  const [error, setError] = useState('')

  function preview(event) {
    event.preventDefault()
    if (!draft.trim()) {
      setError('Enter a heading to preview it.')
      event.currentTarget.elements.headline.focus()
      return
    }
    setHeadline(draft.trim())
  }

  function reset() {
    setDraft('')
    setHeadline(sample)
    setError('')
  }

  return (
    <Container>
      <div className="pb-section">
        <div className="flex flex-wrap items-baseline justify-between gap-3 py-section">
          <h1 className="text-display leading-none tracking-tight">Design <em className="text-forest">system</em></h1>
          <p className="caption text-muted">Colour &nbsp; / &nbsp; Type &nbsp; / &nbsp; Components</p>
        </div>
        <Palette />
        <div className="mt-section grid gap-section lg:grid-cols-2">
          <section className="min-w-0">
            <h2 className="mb-5 text-title">Typography</h2>
            <Card variant="soft">
              <p className="caption text-forest">Cormorant Garamond</p>
              <p aria-live="polite" className="my-6 font-serif text-5xl font-medium leading-tight">{headline}</p>
              <p className="border-t border-sage pt-5">Inter for body copy, labels and everyday reading.</p>
            </Card>
          </section>
          <section>
            <h2 className="mb-5 text-title">Component studio</h2>
            <Card>
              <form onSubmit={preview}>
                <Input label="Preview heading" name="headline" placeholder="Type a short phrase"
                  hint="Try up to 60 characters in the typography sample." maxLength={60}
                  value={draft} error={error} onChange={(event) => {
                    setDraft(event.target.value)
                    setError('')
                  }} />
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button type="submit">Preview <ArrowRight size={17} aria-hidden="true" /></Button>
                  <Button variant="secondary" onClick={reset} disabled={!draft && !error && headline === sample}>
                    <RotateCcw size={16} aria-hidden="true" /> Reset
                  </Button>
                </div>
                <div role="status" className="mt-5">
                  {error ? <Badge tone="error">Needs input</Badge>
                    : draft.trim() === headline && draft ? <Badge tone="success"><Check size={15} aria-hidden="true" /> Applied</Badge>
                    : <Badge>{draft ? 'Draft' : 'Preview only'}</Badge>}
                </div>
              </form>
            </Card>
          </section>
        </div>
      </div>
    </Container>
  )
}
