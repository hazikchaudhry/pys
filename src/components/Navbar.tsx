import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
]

const displayFont = { fontFamily: "'Cormorant Garamond', Georgia, serif" }

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-paper border-b border-rule">
      <div className="max-w-5xl mx-auto px-8 flex items-center justify-between h-16">

        <NavLink to="/" style={displayFont} className="text-xl font-light tracking-[0.12em] text-ink">
          Pakistan Youth Society
        </NavLink>

        <ul className="hidden md:flex items-center gap-10">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end
                className={({ isActive }) =>
                  `text-xs tracking-[0.18em] uppercase transition-opacity ${
                    isActive ? 'text-ink opacity-100' : 'text-ink opacity-40 hover:opacity-70'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden flex flex-col gap-[5px] p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-px bg-ink transition-all duration-300 ${open ? 'rotate-45 translate-y-[6px]' : ''}`} />
          <span className={`block w-5 h-px bg-ink transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-ink transition-all duration-300 ${open ? '-rotate-45 -translate-y-[6px]' : ''}`} />
        </button>
      </div>

      {open && (
        <ul className="md:hidden border-t border-rule px-8 py-8 flex flex-col gap-6 bg-paper">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `text-xs tracking-[0.18em] uppercase ${isActive ? 'text-ink' : 'text-ink opacity-40'}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
