import React from 'react'
import HarmonySwatch from './HarmonySwatch'
import { HARMONY_ANGLES } from '../utils/colorUtils'

const HARMONY_CONFIG = {
  complementary: {
    title: 'Complementary',
    angleLabel: '180° opposite',
    diagram: 'BASE ───────── 180° ───────── COMPLEMENT',
    description: 'High contrast pairing on opposite sides of the chromatic wheel. Maximizes visual tension and vibrancy.'
  },
  analogous: {
    title: 'Analogous',
    angleLabel: '±30° adjacent',
    diagram: '-30° ← BASE → +30°',
    description: 'Neighboring hues that share undertones. Creates serene, natural, harmonious transitions.'
  },
  triadic: {
    title: 'Triadic',
    angleLabel: '120° equilateral',
    diagram: 'BASE ↙ 120° ↘ 240°',
    description: 'Equally spaced across 3 wheel coordinates. Balanced, lively energy while preserving harmony.'
  },
  splitComplementary: {
    title: 'Split Complementary',
    angleLabel: '150° & 210° flanks',
    diagram: 'SPLIT 1 ← 150° ── BASE ── 210° → SPLIT 2',
    description: 'Base combined with the two hues adjacent to its direct complement. Softer nuance than standard complement.'
  },
  square: {
    title: 'Square',
    angleLabel: '90° isometric',
    diagram: 'BASE ── 90° ── 180° ── 270°',
    description: 'Four colors spaced at 90° intervals. Dynamic balance that works best when one color dominates.'
  },
  tetradic: {
    title: 'Tetradic',
    angleLabel: 'Double complement (60° & 180°)',
    diagram: 'PAIR 1 [BASE ↔ 180°] ── PAIR 2 [60° ↔ 240°]',
    description: 'Two complementary pairs arranged in a rectangular relationship. Rich, multi-faceted palette diversity.'
  },
  monochromatic: {
    title: 'Monochromatic',
    angleLabel: 'Tonal luminosity scale',
    diagram: 'TINT (+30%) ──── BASE ──── SHADE (-30%)',
    description: 'Pure single hue varied across lightness and saturation thresholds. Clean, cohesive, timeless.'
  }
}

export default function HarmonyCard({
  type,
  colors = [],
  onCopy,
  copiedId,
  onMakeActive,
  onHoverHarmony,
  onLeaveHarmony
}) {
  const config = HARMONY_CONFIG[type] || {
    title: type,
    angleLabel: '',
    diagram: '',
    description: ''
  }

  const angles = HARMONY_ANGLES[type] || []

  const handleMouseEnter = () => {
    if (onHoverHarmony) {
      onHoverHarmony({ type, label: config.title, angles })
    }
  }

  const handleMouseLeave = () => {
    if (onLeaveHarmony) {
      onLeaveHarmony()
    }
  }

  return (
    <div
      className={`harmonyLabCard card-${type}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-harmony={type}
    >
      {/* Card Header with Typographic Architecture */}
      <div className="harmonyCardHeader">
        <div className="harmonyTitleBlock">
          <div className="harmonyTitleRow">
            <h3 className="harmonyCardTitle">{config.title}</h3>
            <span className="harmonyAngleBadge">{config.angleLabel}</span>
          </div>
          <div className="harmonyDiagram" aria-hidden="true">
            {config.diagram}
          </div>
        </div>
      </div>

      {/* Composition Swatch Surface */}
      <div className={`harmonySwatchComposition layout-${type}`}>
        {colors.map((color, index) => {
          const swatchId = `${type}-${index}`
          const isBase = color.label === 'Base' || (type === 'analogous' && index === 1) || (type === 'monochromatic' && index === 2)
          return (
            <HarmonySwatch
              key={swatchId}
              color={color}
              isBase={isBase}
              onCopy={onCopy}
              isCopied={copiedId === swatchId}
              swatchId={swatchId}
              onMakeActive={onMakeActive}
              proportionClass={`item-${index}`}
            />
          )
        })}
      </div>

      {/* Card Footer Insight */}
      <div className="harmonyCardFooter">
        <p className="harmonyDescription">{config.description}</p>
      </div>
    </div>
  )
}
