import { useState } from 'react'
import { Menu, X } from 'lucide-react'

import { navigation } from '../navigation'

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Tech Ascend Consulting home">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span>Tech Ascend<small>Consulting</small></span>
    </a>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand />
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((previous) => !previous)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="site-nav" aria-label="Main navigation" className={open ? 'site-nav is-open' : 'site-nav'}>
          {navigation.map(({ id, title }) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{title}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
