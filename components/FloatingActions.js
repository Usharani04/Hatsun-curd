'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function FloatingActions() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 500)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <Link
        href="/leads"
        className="rounded-full bg-clay-600 text-milk-100 px-5 py-3 text-sm font-semibold shadow-lg hover:bg-clay-700 hover:animate-jump active:scale-95 transition-colors"
      >
        Partner With Us
      </Link>
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className="w-11 h-11 rounded-full bg-pasture-800 text-milk-100 shadow-lg flex items-center justify-center hover:bg-pasture-700 active:scale-90 transition-all"
      >
        ↑
      </button>
    </div>
  )
}
