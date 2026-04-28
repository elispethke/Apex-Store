'use client'

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { SearchIcon, CartIcon } from "../ui/Icons"

interface NavLink {
  label: string
  href: string
}

const NAV_LINKS: NavLink[] = [
  { label: 'Collection', href: "#collections" },
  { label: 'Products',   href: "#products"    },
  { label: 'About',      href: "#about"       },
  { label: 'Contact',    href: "#contact"     },
]

interface HeaderProps {
  cartCount?: number
}

export default function Header({ cartCount = 0 }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`
        fixed inset-x-0 top-0 z-50 transition-all duration-500
        ${scrolled
          ? 'bg-apex-black/80 backdrop-blur-xl border-b border-white/5 py-4'
          : 'bg-transparent py-6'
        }
      `}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between" style={{ paddingLeft: 'clamp(2rem, 6vw, 7rem)', paddingRight: 'clamp(2rem, 6vw, 7rem)' }}>

        {/* ── LOGO ──────────────────────────────────────────────── */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="
            w-9 h-9 rounded-xl
            bg-gradient-to-br from-apex-purple to-apex-pink
            flex items-center justify-center
            group-hover:scale-110 transition-transform duration-300
            animate-glow
          ">
            <span className="font-display text-white text-sm">A</span>
          </div>
          <span className="font-display text-2xl tracking-wider gradient-text">
            APEX
          </span>
        </Link>

        {/* ── NAVEGAÇÃO DESKTOP ──────────────────────────────────── */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = !link.href.startsWith('#') && pathname === link.href
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`
                  text-sm font-medium tracking-wider
                  transition-colors duration-200
                  relative group
                  ${isActive ? 'text-white' : 'text-apex-gray hover:text-white'}
                `}
              >
                {link.label}
                <span className={`
                  absolute -bottom-1 left-0 h-px
                  bg-gradient-to-r from-apex-purple to-apex-pink
                  transition-all duration-300
                  ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}
                `} />
              </Link>
            )
          })}
        </nav>

        {/* ── AÇÕES DIREITA ──────────────────────────────────────── */}
        <div className="flex items-center gap-4">

          {/* Busca — desktop only */}
          <button
            className="hidden md:flex w-9 h-9 items-center justify-center text-apex-gray hover:text-white transition-colors duration-200"
            aria-label="Buscar"
          >
            <SearchIcon />
          </button>

          {/* Carrinho */}
          <button
            className="relative flex items-center justify-center w-9 h-9 text-apex-gray hover:text-white transition-colors duration-200"
            aria-label={`Carrinho${cartCount > 0 ? `, ${cartCount} itens` : ''}`}
          >
            <CartIcon />
            {cartCount > 0 && (
              <span className="
                absolute -top-1 -right-1
                w-4 h-4 rounded-full
                bg-gradient-to-br from-apex-purple to-apex-pink
                text-white text-[10px] font-bold
                flex items-center justify-center
                pointer-events-none
              ">
                {cartCount}
              </span>
            )}
          </button>

          {/* Login — desktop only */}
          <button className="hidden md:block btn-outline text-sm py-2 px-5">
            Enter
          </button>

          {/* Hambúrguer — mobile only */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
          >
            <span className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>

        </div>
      </div>

      {/* ── MENU MOBILE ────────────────────────────────────────────── */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}
        aria-hidden={!menuOpen}
      >
        <nav className="glass border-t border-white/5 px-12 py-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-apex-gray hover:text-white text-lg font-medium transition-colors duration-200"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <button className="btn-apex mt-2 justify-center">Enter</button>
        </nav>
      </div>
    </header>
  )
}
