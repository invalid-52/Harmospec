import React, { useState } from 'react'
import { getContrastColor, formatHsl } from '../utils/colorUtils'

export default function HarmonySwatch({
  color,
  isBase = false,
  onCopy,
  isCopied = false,
  swatchId,
  onMakeActive,
  proportionClass = ''
}) {
  const [isHovered, setIsHovered] = useState(false)
  const contrast = getContrastColor(color.hex)
  const hslText = color.hsl ? formatHsl(color.hsl) : ''

  const handleClick = (e) => {
    e.stopPropagation()
    onCopy(swatchId, color.hex.toUpperCase())
  }

  const handleMakeActive = (e) => {
    e.stopPropagation()
    if (onMakeActive) {
      onMakeActive(color.hex)
    }
  }

  return (
    <div
      className={`harmonySwatch ${proportionClass} ${isCopied ? 'isCopied' : ''} ${isBase ? 'isBaseSwatch' : ''}`}
      style={{
        backgroundColor: color.hex,
        '--swatch-contrast': contrast
      }}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="button"
      tabIndex={0}
      title={`Click to copy ${color.hex.toUpperCase()}${!isBase ? ' • Double click / icon to set as active' : ''}`}
      aria-label={`${color.label || 'Color'} ${color.hex.toUpperCase()}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleClick(e)
        }
      }}
    >
      {/* Top badges: Base Indicator & Make Active button */}
      <div className="swatchTopBar">
        {isBase ? (
          <span className="baseBadge" style={{ color: contrast, borderColor: `${contrast}40` }}>
            BASE
          </span>
        ) : (
          <span className="swatchRoleLabel" style={{ color: contrast }}>
            {color.label}
          </span>
        )}

        {!isBase && onMakeActive && (
          <button
            className="swatchPromoteBtn"
            onClick={handleMakeActive}
            title={`Set ${color.hex.toUpperCase()} as primary color`}
            style={{ color: contrast, borderColor: `${contrast}33` }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        )}
      </div>

      {/* Main Content: Copied confirmation or Hex/HSL details */}
      <div className="swatchBody">
        {isCopied ? (
          <div className="swatchCopiedFeedback" style={{ color: contrast }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>Copied!</span>
          </div>
        ) : (
          <div className="swatchDetails">
            <span className="swatchHexCode" style={{ color: contrast }}>
              {color.hex.toUpperCase()}
            </span>
            <span
              className={`swatchHslCode ${isHovered ? 'visible' : ''}`}
              style={{ color: contrast }}
            >
              {hslText}
            </span>
          </div>
        )}
      </div>

      {/* Bottom click hint */}
      <div className="swatchBottomBar">
        <span className="swatchCopyHint" style={{ color: contrast }}>
          {isCopied ? 'Hex in clipboard' : 'Click to copy'}
        </span>
      </div>
    </div>
  )
}
