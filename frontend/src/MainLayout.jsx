import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import Container from './components/Container'
import Navbar from './components/Navbar'

function Footer() {
  return (
    <footer className="site-footer text-forest">
      <Container>
        <div className="flex flex-col gap-8 border-t border-forest/30 py-section md:flex-row md:items-center md:justify-between">
          <Link to="/" aria-label="Luméra home" className="footer-wordmark">luméra</Link>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 text-sm sm:gap-x-16">
            <div>
              <Link to="/explore">Explore</Link>
              <Link to="/find-my-match">Find My Match</Link>
              <Link to="/compare">Compare</Link>
            </div>
            <div>
              <Link to="/community">Community</Link>
              <Link to="/wishlist">Wishlist</Link>
              <Link to="/profile">Profile</Link>
            </div>
          </nav>
        </div>
      </Container>
    </footer>
  )
}

export default function MainLayout() {
  const location = useLocation()
  const main = useRef(null)
  const previous = useRef(location.key)

  useEffect(() => {
    document.title = main.current.querySelector('h1').textContent + ' | Luméra'
    if (previous.current !== location.key) {
      main.current.focus({ preventScroll: true })
      window.scrollTo(0, 0)
      previous.current = location.key
    }
  }, [location])

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-30 focus:bg-ivory focus:p-4">Skip to content</a>
      <Navbar key={location.key} />
      <main id="content" ref={main} tabIndex={-1} className="flex-1 focus-visible:-outline-offset-4">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
