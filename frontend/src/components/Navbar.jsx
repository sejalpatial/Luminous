import { useEffect, useRef, useState } from 'react'
import { NavLink, Link } from 'react-router'
import { Heart, Menu, Search, UserRound, X } from 'lucide-react'
import Container from './Container'

const pages = [
  ['/', 'Home'],
  ['/explore', 'Explore'],
  ['/community', 'Community'],
]
const tools = [
  ['/search', 'Search', Search],
  ['/wishlist', 'Wishlist', Heart],
  ['/profile', 'Profile', UserRound],
]
const linkStyle = 'inline-flex min-h-12 items-center gap-3 hover:underline underline-offset-8 aria-[current=page]:underline aria-[current=page]:font-semibold'
const matchStyle = 'inline-flex min-h-control items-center justify-center rounded-control bg-forest px-5 text-sm font-medium text-ivory hover:bg-charcoal aria-[current=page]:underline underline-offset-4'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const menu = useRef(null)
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    function update() {
      setCompact(window.scrollY > 48)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (open) menu.current.querySelector('a').focus()
  }, [open])

  function handleKey(event) {
    if (open && event.key === 'Escape') {
      setOpen(false)
      toggle.current.focus()
    }
  }

  return (
    <header className="sticky top-0 z-20 bg-ivory text-forest" data-compact={compact}>
      <Container>
        <nav aria-label="Main" onKeyDown={handleKey}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
          }}>
          <div className="masthead">
            <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-links"
              aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}
              className="grid size-11 cursor-pointer place-items-center lg:hidden">
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
            <div className="hidden items-center gap-7 text-sm lg:flex">
              {pages.map(([to, label]) => <NavLink key={to} to={to} className={linkStyle}>{label}</NavLink>)}
            </div>
            <Link to="/" aria-label="Luméra home" className="wordmark">luméra</Link>
            <div className="flex items-center justify-self-end">
              <NavLink to="/find-my-match" className="mr-4 hidden py-3 text-sm font-medium underline underline-offset-8 hover:decoration-2 aria-[current=page]:decoration-2 lg:block">Find My Match</NavLink>
              {tools.map(([to, label, Icon]) => (
                <NavLink key={to} to={to} aria-label={label} title={label}
                  className="grid size-11 place-items-center rounded-control hover:bg-panel aria-[current=page]:bg-panel aria-[current=page]:border-b-2 max-lg:last:hidden">
                  <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
                </NavLink>
              ))}
            </div>
          </div>
          <div ref={menu} id="mobile-links" hidden={!open} className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-sand px-2 pb-5 lg:hidden">
            <div className="grid py-2">
              {[...pages, ...tools].map(([to, label, Icon]) => (
                <NavLink key={to} to={to} className={linkStyle}>
                  {Icon && <Icon size={18} aria-hidden="true" />}{label}
                </NavLink>
              ))}
            </div>
            <NavLink to="/find-my-match" className={matchStyle}>Find My Match</NavLink>
          </div>
        </nav>
      </Container>
    </header>
  )
}
