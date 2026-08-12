'use client'

import { useEffect, useRef, useState } from 'react'

const stats = [
  { label: 'Years of tradition', value: 45, suffix: '+' },
  { label: 'Litres set daily', value: 12000, suffix: '+' },
  { label: 'Grass-fed herds', value: 320, suffix: '+' },
  { label: 'Cities delivered to', value: 60, suffix: '+' },
]

function useCountUp(target, duration = 1500, start) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return
    let startTime = null
    let frame

    function tick(timestamp) {
      if (startTime === null) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.floor(eased * target))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [start, target, duration])

  return value
}

function StatItem({ stat, start }) {
  const value = useCountUp(stat.value, 1600, start)
  return (
    <div className="text-center">
      <p className="font-display text-4xl md:text-5xl font-semibold text-milk-100">
        {value.toLocaleString()}
        {stat.suffix}
      </p>
      <p className="mt-2 text-sm text-pasture-200 font-medium">{stat.label}</p>
    </div>
  )
}

export default function StatsCounter() {
  const ref = useRef(null)
  const [start, setStart] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {stats.map((s) => (
        <StatItem key={s.label} stat={s} start={start} />
      ))}
    </div>
  )
}
