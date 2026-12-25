import { FormEvent, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'

const links = [
  { to: '/maps', label: 'Maps' },
  { to: '/agents', label: 'Agents' },
  { to: '/learn', label: 'Learn' },
  { to: '/search', label: 'Search' },
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const nav = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    nav(q.trim() ? `/search?q=${encodeURIComponent(q.trim())}` : '/search')
    setQ('')
  }

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="bar">
        <Link to="/" className="brand" aria-label="SMOKE LAB home">
          <svg viewBox="0 0 64 64" width="28" height="28" aria-hidden="true">
            <circle cx="24" cy="36" r="13" fill="#7F9C97" />
            <circle cx="38" cy="30" r="15" fill="#A9BFBA" />
            <circle cx="44" cy="40" r="9" fill="#D3DEDB" />
          </svg>
          <span>Smoke Lab</span>
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen((v) => !v)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className={open ? 'nav open' : 'nav'}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? 'active' : '')}>
              {l.label}
            </NavLink>
          ))}
          <form onSubmit={submit} className="nav-search" role="search">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search smokes" aria-label="Search smokes" />
            <button type="submit">Go</button>
          </form>
        </nav>
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="foot">
        <p>
          Smoke Lab is a fan project and is not affiliated with Riot Games. VALORANT and its agent and map names are
          trademarks of Riot Games. Maps here are schematic drawings, not official minimaps.
        </p>
      </footer>
    </>
  )
}
