'use client'

import { useEffect, useRef } from 'react'

/**
 * Muted looping clip standing in for an animated GIF. It plays only while
 * on screen, and stays on the poster frame under `prefers-reduced-motion`.
 */
export function LoopVideo({
  src,
  poster,
  label,
  className,
}: {
  src: string
  poster: string
  label: string
  className?: string
}) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false

    const sync = () => {
      if (mq.matches || !visible) el.pause()
      else el.play().catch(() => {})
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    io.observe(el)
    mq.addEventListener('change', sync)

    return () => {
      io.disconnect()
      mq.removeEventListener('change', sync)
    }
  }, [])

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="metadata"
    />
  )
}
