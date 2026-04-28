'use client'

// 'use client' porque usamos useEffect para animações
// que dependem do browser (window, scroll, etc.)

'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import tenisHero2 from '@/public/img/tenisHero2.png'

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      const hero = heroRef.current
      if (!hero) return

      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2

      const elements = hero.querySelectorAll<HTMLElement>('[data-parallax]')
      elements.forEach((el) => {
        const speed = parseFloat(el.dataset.speed || '1')
        el.style.transform = `translate(${x * speed * 20}px, ${y * speed * 20}px)`
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-apex-black"
    >

      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_60%_at_60%_50%,rgba(124,58,237,0.25)_0%,transparent_70%)]"/>
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_40%_40%_at_80%_80%,rgba(236,72,153,0.15)_0%,transparent_60%)]"/>
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_30%_30%_at_20%_20%,rgba(6,182,212,0.12)_0%,transparent_60%)]"/>

      {/* ESFERAS */}
      <div data-parallax data-speed="0.5" className="absolute -left-20 top-1/4 z-0 w-80 h-80 rounded-full bg-gradient-to-br from-apex-purple to-apex-pink opacity-30 blur-3xl animate-spin-slow"/>
      <div data-parallax data-speed="0.8" className="absolute right-20 top-16 z-0 w-48 h-48 rounded-full bg-gradient-to-br from-apex-cyan to-apex-purple opacity-40 blur-2xl"/>
      <div data-parallax data-speed="1.2" className="absolute right-40 bottom-32 z-0 w-28 h-28 rounded-full bg-gradient-to-br from-apex-pink to-apex-purple opacity-60 blur-xl"/>
      <div data-parallax data-speed="0.9" className="absolute left-32 bottom-24 z-0 w-20 h-20 rounded-full bg-apex-cyan opacity-40 blur-xl"/>

      {/* GRID */}
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* CONTEÚDO PRINCIPAL */}
      <div
        className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-24 pb-16"
        style={{ paddingLeft: 'clamp(2rem, 6vw, 7rem)', paddingRight: 'clamp(2rem, 6vw, 7rem)' }}
      >

        {/* TEXTO */}
        <div className="flex flex-col gap-8">

          <div className="inline-flex items-center gap-3 w-fit glass rounded-full px-4 py-2 border border-apex-purple/30">
            <span className="relative flex w-2 h-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-apex-purple opacity-75"/>
              <span className="relative inline-flex rounded-full w-2 h-2 bg-apex-purple"/>
            </span>
            <span className="text-xs font-medium text-apex-gray tracking-widest uppercase">
              New Collection 2026
            </span>
          </div>

          <div>
            <h1 className="font-display text-[clamp(72px,10vw,140px)] leading-none text-apex-white">
              MOVE
            </h1>
            <h1 className="font-display text-[clamp(72px,10vw,140px)] leading-none gradient-text">
              BEYOND
            </h1>
            <h1
              className="font-display text-[clamp(72px,10vw,140px)] leading-none"
              style={{
                WebkitTextStroke: '2px rgba(255,255,255,0.2)',
                color: 'transparent',
              }}
            >
              LIMITS
            </h1>
          </div>

          <p className="text-apex-gray text-lg font-light max-w-md leading-relaxed">
            Premium sneakers for those who don’t accept the ordinary.
            Futuristic design, extreme comfort, absolute performance.
          </p>

          <div className="flex items-center gap-4 flex-wrap">
            <button className="btn-apex text-base px-8 py-4">
              Comprar agora
            </button>
            <button className="btn-outline text-base px-8 py-4">
              Ver coleção
            </button>
          </div>

        </div>

        {/* IMAGEM */}
        <div className="relative flex items-center justify-end h-[500px] lg:h-[600px]" style={{ marginRight: '-3rem' }}>

          <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(124,58,237,0.35)_0%,transparent_70%)]"/>

          <div data-parallax data-speed="1.5" className="relative z-10 animate-float">
            <Image
              src={tenisHero2}
              alt="APEX Sneaker"
              width={520}
              height={520}
              className="object-contain drop-shadow-[0_0_60px_rgba(124,58,237,0.6)]"
              priority
            />
          </div>

          {/* CARD */}
          <div
            data-parallax
            data-speed="0.6"
            className="
              absolute -bottom-12 left-6
              glass rounded-2xl
              p-4 flex items-center gap-4
              min-w-[200px]
              border border-white/10
            "
          >
            <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-br from-apex-purple to-apex-pink">
              <Image
                src={tenisHero2}
                alt="Thumbnail"
                width={48}
                height={48}
                className="object-cover w-full h-full"
              />
            </div>
            <div>
              <div className="text-sm font-semibold text-apex-white">APEX Pro X1</div>
              <div className="text-xs text-apex-gray mt-0.5">Edição limitada</div>
              <div className="text-sm font-bold gradient-text mt-1">R$ 1.299</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}