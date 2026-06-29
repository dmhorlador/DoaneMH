'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Only show on non-touch devices
    if ('ontouchstart' in window) return

    let x = 0, y = 0
    let ringX = 0, ringY = 0
    let animId: number

    const onMouseMove = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = `${x}px`
        dotRef.current.style.top = `${y}px`
      }
    }

    const animate = () => {
      ringX += (x - ringX) * 0.12
      ringY += (y - ringY) * 0.12
      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`
        ringRef.current.style.top = `${ringY}px`
      }
      animId = requestAnimationFrame(animate)
    }

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [role="button"]')) {
        dotRef.current?.style.setProperty('transform', 'translate(-50%,-50%) scale(1.5)')
        ringRef.current?.style.setProperty('width', '50px')
        ringRef.current?.style.setProperty('height', '50px')
        ringRef.current?.style.setProperty('border-color', 'rgba(255,46,136,0.8)')
      }
    }

    const onMouseOut = () => {
      dotRef.current?.style.setProperty('transform', 'translate(-50%,-50%) scale(1)')
      ringRef.current?.style.setProperty('width', '30px')
      ringRef.current?.style.setProperty('height', '30px')
      ringRef.current?.style.setProperty('border-color', 'rgba(255,46,136,0.5)')
    }

    window.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)
    animId = requestAnimationFrame(animate)

    if (dotRef.current) dotRef.current.style.opacity = '1'
    if (ringRef.current) ringRef.current.style.opacity = '1'

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" style={{ opacity: 0 }} />
      <div ref={ringRef} className="cursor-ring" style={{ opacity: 0 }} />
    </>
  )
}
