'use client'

import { useRef, useState } from 'react'

const testimonials = [
  {
    name: 'Meena R.',
    role: 'Kirana Store Owner, Erode',
    quote:
      'Customers ask for Hatsun by name now. It moves off the shelf faster than anything else in the dairy section.',
  },
  {
    name: 'Karthik S.',
    role: 'Home Chef',
    quote:
      'The texture is what sold me — thick enough for a proper thayir sadam, without being sour by evening.',
  },
  {
    name: 'Divya P.',
    role: 'Catering Business',
    quote:
      'We order the bulk packs for every wedding now. Consistent quality, and delivery is always on time.',
  },
  {
    name: 'Arjun M.',
    role: 'Regular Customer',
    quote:
      'Grew up on curd like this at my grandmother\'s house. Good to find it again in a store near me.',
  },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const trackRef = useRef(null)
  const dragState = useRef({ startX: 0, dragging: false, delta: 0 })

  function goTo(i) {
    const clamped = Math.max(0, Math.min(testimonials.length - 1, i))
    setIndex(clamped)
  }

  function onPointerDown(e) {
    dragState.current.dragging = true
    dragState.current.startX = e.touches ? e.touches[0].clientX : e.clientX
    dragState.current.delta = 0
  }

  function onPointerMove(e) {
    if (!dragState.current.dragging) return
    const x = e.touches ? e.touches[0].clientX : e.clientX
    dragState.current.delta = x - dragState.current.startX
  }

  function onPointerUp() {
    if (!dragState.current.dragging) return
    dragState.current.dragging = false
    const { delta } = dragState.current
    if (delta > 60) goTo(index - 1)
    else if (delta < -60) goTo(index + 1)
    dragState.current.delta = 0
  }

  return (
    <div>
      <div
        ref={trackRef}
        className="overflow-hidden select-none cursor-grab active:cursor-grabbing"
        onTouchStart={onPointerDown}
        onTouchMove={onPointerMove}
        onTouchEnd={onPointerUp}
        onMouseDown={onPointerDown}
        onMouseMove={onPointerMove}
        onMouseUp={onPointerUp}
        onMouseLeave={onPointerUp}
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {testimonials.map((t) => (
            <div key={t.name} className="w-full shrink-0 px-2">
              <div className="bg-milk-50 border border-pasture-200 rounded-3xl p-8 md:p-10 text-center max-w-2xl mx-auto">
                <p className="font-display text-xl md:text-2xl text-pasture-900 leading-relaxed text-balance">
                  "{t.quote}"
                </p>
                <p className="mt-5 font-semibold text-clay-600">{t.name}</p>
                <p className="text-sm text-pasture-800/60">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-6 mt-6">
        <button
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          className="w-10 h-10 rounded-full border-2 border-pasture-800 text-pasture-800 flex items-center justify-center hover:bg-pasture-800 hover:text-milk-100 active:scale-90 transition-all disabled:opacity-30 disabled:pointer-events-none"
          aria-label="Previous testimonial"
        >
          ←
        </button>

        <div className="flex gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => goTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-6 bg-pasture-800' : 'w-2 bg-pasture-300 hover:bg-pasture-400'
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => goTo(index + 1)}
          disabled={index === testimonials.length - 1}
          className="w-10 h-10 rounded-full border-2 border-pasture-800 text-pasture-800 flex items-center justify-center hover:bg-pasture-800 hover:text-milk-100 active:scale-90 transition-all disabled:opacity-30 disabled:pointer-events-none"
          aria-label="Next testimonial"
        >
          →
        </button>
      </div>
      <p className="text-center text-xs text-pasture-800/50 mt-3 md:hidden">Swipe to see more →</p>
    </div>
  )
}
