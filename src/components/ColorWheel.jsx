import React, { useRef, useEffect, useState, useCallback } from 'react'
import { hexToHsl, hslToHex } from '../utils/colorUtils'

export default function ColorWheel({
  color,
  onChange,
  size = 280,
  harmonyOverlay = null, // e.g. { type: 'complementary', angles: [0, 180] }
  theme = 'dark'
}) {
  const canvasRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const hsl = hexToHsl(color)
  const isDark = theme === 'dark'

  const drawWheel = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1

    canvas.width = size * dpr
    canvas.height = size * dpr
    canvas.style.width = `${size}px`
    canvas.style.height = `${size}px`

    ctx.save()
    ctx.scale(dpr, dpr)
    ctx.clearRect(0, 0, size, size)

    const centerX = size / 2
    const centerY = size / 2
    const outerRadius = size / 2 - 10
    const innerRadius = outerRadius * 0.38

    // 1. Draw outer ambient bezel
    ctx.beginPath()
    ctx.arc(centerX, centerY, outerRadius + 6, 0, Math.PI * 2)
    ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)'
    ctx.fill()
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)'
    ctx.lineWidth = 1
    ctx.stroke()

    // 2. Draw color spectrum ring
    const step = 0.5 // High angular resolution
    for (let angle = 0; angle < 360; angle += step) {
      const startAngle = (angle - 0.5) * Math.PI / 180
      const endAngle = (angle + step + 0.5) * Math.PI / 180

      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.arc(centerX, centerY, outerRadius, startAngle, endAngle)
      ctx.closePath()

      const grad = ctx.createRadialGradient(
        centerX, centerY, innerRadius,
        centerX, centerY, outerRadius
      )
      grad.addColorStop(0, `hsl(${angle}, 20%, 95%)`)
      grad.addColorStop(0.4, `hsl(${angle}, 100%, 52%)`)
      grad.addColorStop(0.85, `hsl(${angle}, 100%, 42%)`)
      grad.addColorStop(1, `hsl(${angle}, 95%, 28%)`)

      ctx.fillStyle = grad
      ctx.fill()
    }

    // 3. Clip inner center hole (aperture)
    ctx.beginPath()
    ctx.arc(centerX, centerY, innerRadius, 0, Math.PI * 2)
    ctx.fillStyle = isDark ? '#0e1117' : '#ffffff'
    ctx.fill()
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)'
    ctx.lineWidth = 1.5
    ctx.stroke()

    // 4. Center active color core
    const coreRadius = innerRadius - 8
    ctx.beginPath()
    ctx.arc(centerX, centerY, coreRadius, 0, Math.PI * 2)
    ctx.fillStyle = color
    ctx.fill()

    // Core specular shine
    const shine = ctx.createLinearGradient(
      centerX - coreRadius, centerY - coreRadius,
      centerX + coreRadius, centerY + coreRadius
    )
    shine.addColorStop(0, 'rgba(255, 255, 255, 0.25)')
    shine.addColorStop(0.5, 'rgba(255, 255, 255, 0.0)')
    shine.addColorStop(1, isDark ? 'rgba(0, 0, 0, 0.35)' : 'rgba(0, 0, 0, 0.15)')
    ctx.fillStyle = shine
    ctx.fill()

    // 5. Draw Harmonic Overlay lines and satellite nodes if active
    if (harmonyOverlay && hsl && harmonyOverlay.angles && harmonyOverlay.angles.length > 0) {
      const activeRadius = innerRadius + (outerRadius - innerRadius) * (1 - (hsl.l - 20) / 60)
      const points = harmonyOverlay.angles.map(offset => {
        const h = (hsl.h + offset + 360) % 360
        const rad = (h - 90) * Math.PI / 180
        return {
          x: centerX + Math.cos(rad) * activeRadius,
          y: centerY + Math.sin(rad) * activeRadius,
          hue: h,
          isBase: offset === 0
        }
      })

      // Draw connecting geometric polygon or chords
      if (points.length > 1) {
        ctx.beginPath()
        ctx.moveTo(points[0].x, points[0].y)
        for (let i = 1; i < points.length; i++) {
          ctx.lineTo(points[i].x, points[i].y)
        }
        if (points.length > 2) {
          ctx.closePath()
        }
        ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.75)' : 'rgba(15, 23, 42, 0.75)'
        ctx.lineWidth = 2
        ctx.setLineDash([4, 4])
        ctx.stroke()
        ctx.setLineDash([])

        // Subtle fill for polygon if >= 3 vertices
        if (points.length >= 3) {
          ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)'
          ctx.fill()
        }
      }

      // Draw satellite nodes
      points.forEach(pt => {
        if (!pt.isBase) {
          ctx.beginPath()
          ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2)
          ctx.fillStyle = `hsl(${pt.hue}, 100%, 50%)`
          ctx.fill()
          ctx.strokeStyle = isDark ? '#ffffff' : '#0f172a'
          ctx.lineWidth = 2
          ctx.stroke()
        }
      })
    }

    // 6. Draw Primary Selected Color Pointer
    if (hsl) {
      const indicatorAngle = (hsl.h - 90) * Math.PI / 180
      // Lightness mapped to normalized radius between inner and outer
      const normalizedL = Math.max(0, Math.min(1, 1 - (hsl.l - 20) / 60))
      const indicatorRadius = innerRadius + (outerRadius - innerRadius) * normalizedL
      const indicatorX = centerX + Math.cos(indicatorAngle) * indicatorRadius
      const indicatorY = centerY + Math.sin(indicatorAngle) * indicatorRadius

      // Subtle shadow pulse
      ctx.beginPath()
      ctx.arc(indicatorX, indicatorY, 14, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)'
      ctx.fill()

      // Outer glowing ring
      ctx.beginPath()
      ctx.arc(indicatorX, indicatorY, 11, 0, Math.PI * 2)
      ctx.strokeStyle = isDark ? '#ffffff' : '#0f172a'
      ctx.lineWidth = 3
      ctx.shadowColor = 'rgba(0, 0, 0, 0.5)'
      ctx.shadowBlur = 6
      ctx.stroke()
      ctx.shadowBlur = 0

      // Inner color pip
      ctx.beginPath()
      ctx.arc(indicatorX, indicatorY, 7.5, 0, Math.PI * 2)
      ctx.fillStyle = color
      ctx.fill()
    }

    ctx.restore()
  }, [color, size, hsl, harmonyOverlay, isDark])

  useEffect(() => {
    drawWheel()
  }, [drawWheel])

  const handleInteraction = useCallback((clientX, clientY) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = clientX - rect.left
    const y = clientY - rect.top

    const centerX = size / 2
    const centerY = size / 2
    const outerRadius = size / 2 - 10
    const innerRadius = outerRadius * 0.38

    const dx = x - centerX
    const dy = y - centerY
    const distance = Math.sqrt(dx * dx + dy * dy)

    // Allow interaction if in outer bounds or slightly within center
    if (distance > outerRadius + 15) return

    // Hue from angle (clockwise, 0° at top)
    let angle = Math.atan2(dy, dx) * 180 / Math.PI + 90
    if (angle < 0) angle += 360

    // Lightness calculated inversely from radius distance
    const clampedDist = Math.max(innerRadius, Math.min(outerRadius, distance))
    const normalized = (clampedDist - innerRadius) / (outerRadius - innerRadius)
    const lightness = Math.round(80 - normalized * 60) // 80% near center down to 20% near edge

    const currentSaturation = hsl ? Math.max(50, hsl.s) : 85
    const newColor = hslToHex(Math.round(angle), currentSaturation, Math.max(15, Math.min(85, lightness)))
    onChange(newColor)
  }, [size, hsl, onChange])

  const onMouseDown = (e) => {
    e.preventDefault()
    setIsDragging(true)
    handleInteraction(e.clientX, e.clientY)
  }

  const onTouchStart = (e) => {
    if (e.touches && e.touches[0]) {
      setIsDragging(true)
      handleInteraction(e.touches[0].clientX, e.touches[0].clientY)
    }
  }

  useEffect(() => {
    if (!isDragging) return

    const handleMouseMove = (e) => {
      handleInteraction(e.clientX, e.clientY)
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        e.preventDefault()
        handleInteraction(e.touches[0].clientX, e.touches[0].clientY)
      }
    }

    const handleTouchEnd = () => {
      setIsDragging(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('touchmove', handleTouchMove, { passive: false })
    window.addEventListener('touchend', handleTouchEnd)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [isDragging, handleInteraction])

  return (
    <div className="wheelContainer" style={{ width: size, height: size }}>
      <canvas
        ref={canvasRef}
        className={`colorWheelCanvas ${isDragging ? 'isInteracting' : ''}`}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        role="slider"
        aria-label="Color Wheel Selector. Drag to choose hue and lightness."
        aria-valuenow={hsl ? hsl.h : 0}
        aria-valuemin={0}
        aria-valuemax={360}
        tabIndex={0}
        onKeyDown={(e) => {
          if (!hsl) return
          let newH = hsl.h
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
            newH = (hsl.h + 5) % 360
            onChange(hslToHex(newH, hsl.s, hsl.l))
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
            newH = (hsl.h - 5 + 360) % 360
            onChange(hslToHex(newH, hsl.s, hsl.l))
          }
        }}
      />
      {harmonyOverlay && (
        <div className="wheelOverlayHint">
          <span className="wheelOverlayLabel">{harmonyOverlay.label || harmonyOverlay.type}</span>
        </div>
      )}
    </div>
  )
}
