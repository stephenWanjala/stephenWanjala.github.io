'use client'

import { useEffect, useRef } from 'react'

/**
 * Muted looping clip standing in for an animated GIF. Under
 * `prefers-reduced-motion` it stays on the poster frame.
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
    const sync = () => (mq.matches ? el.pause() : void el.play().catch(() => {}))
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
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
