import React, { useState, useEffect } from 'react'
import {
  getContrastColor,
  formatRgb,
  hexToHsl,
  formatHsl,
  hexToHsv,
  formatHsv,
  getColorName
} from '../utils/colorUtils'

export default function ActiveColorCard({
  color,
  onChange,
  onRandom,
  onReset,
  onEyedropper,
  isFavorite,
  onToggleFavorite,
  onCopySuccess
}) {
  const [hexInput, setHexInput] = useState(color.toUpperCase())
  const [isInputInvalid, setIsInputInvalid] = useState(false)
  const [copiedKey, setCopiedKey] = useState(null)

  const contrast = getContrastColor(color)
  const colorName = getColorName(color)
  const hsv = hexToHsv(color)

  useEffect(() => {
    setHexInput(color.toUpperCase())
    setIsInputInvalid(false)
  }, [color])

  const handleInputChange = (e) => {
    let val = e.target.value.toUpperCase().trim()
    if (!val.startsWith('#')) {
      val = '#' + val
    }
    // Limit to 7 characters (#RRGGBB)
    val = val.slice(0, 7)
    setHexInput(val)

    if (/^#[0-9A-F]{6}$/i.test(val)) {
      setIsInputInvalid(false)
      onChange(val.toLowerCase())
    } else if (val.length === 7) {
      setIsInputInvalid(true)
    }
  }

  const handleCopy = (key, textToCopy) => {
    navigator.clipboard.writeText(textToCopy)
    setCopiedKey(key)
    if (onCopySuccess) {
      onCopySuccess(`${key.toUpperCase()} copied: ${textToCopy}`)
    }
    setTimeout(() => {
      setCopiedKey(null)
    }, 1500)
  }

  return (
    <div className="activeColorCard">
      {/* Hero Color Stage */}
      <div
        className="activeColorStage"
        style={{
          backgroundColor: color,
          boxShadow: `0 12px 36px ${color}33, 0 4px 12px rgba(0,0,0,0.5)`
        }}
      >
        <div className="activeColorMeta" style={{ color: contrast }}>
          <div className="activeColorTag">
            <span className="activeColorDot" style={{ backgroundColor: contrast }} />
            <span>ACTIVE COLOR</span>
          </div>
          <h2 className="activeColorName">{colorName}</h2>
          <span className="activeColorSub">Your current color specification</span>
        </div>

        <button
          className="stageCopyBtn"
          onClick={() => handleCopy('stage-hex', color.toUpperCase())}
          title="Click to copy HEX"
          style={{
            color: contrast,
            borderColor: `${contrast}33`,
            backgroundColor: `${contrast}15`
          }}
        >
          {copiedKey === 'stage-hex' ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Copied</span>
            </>
          ) : (
            <>
              <span className="stageHexDisplay">{color.toUpperCase()}</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
            </>
          )}
        </button>
      </div>

      {/* Primary Input & Utility Controls */}
      <div className="colorControlsRow">
        <div className={`hexInputWrap ${isInputInvalid ? 'hasError' : ''}`}>
          <span className="hexPrefix" aria-hidden="true">HEX</span>
          <input
            type="text"
            className="hexInputField"
            value={hexInput}
            onChange={handleInputChange}
            placeholder="#6366F1"
            maxLength={7}
            spellCheck={false}
            aria-label="Hex color code input"
          />
        </div>

        <div className="actionButtonGroup">
          <button
            className="toolActionBtn"
            onClick={onEyedropper}
            title="Pick color from screen (Eyedropper)"
            aria-label="Eyedropper tool"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m2 22 1-1h3l9-9" />
              <path d="M3 21v-3l9-9" />
              <path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" />
            </svg>
          </button>

          <button
            className="toolActionBtn"
            onClick={onRandom}
            title="Generate random color (R)"
            aria-label="Generate random color"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="12" height="12" x="2" y="10" rx="2" ry="2" />
              <path d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6" />
              <path d="M6 18h.01" />
              <path d="M10 14h.01" />
              <path d="M15 6h.01" />
              <path d="M18 9h.01" />
            </svg>
          </button>

          <button
            className="toolActionBtn"
            onClick={onReset}
            title="Reset to default indigo"
            aria-label="Reset color"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>

          <button
            className={`toolActionBtn ${isFavorite ? 'isFavoriteActive' : ''}`}
            onClick={onToggleFavorite}
            title={isFavorite ? "Remove from favorites (F)" : "Save to favorites (F)"}
            aria-label={isFavorite ? "Remove from favorites" : "Save to favorites"}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Discrete Copyable Color Values */}
      <div className="colorValuesGrid">
        {/* HEX */}
        <button
          className="colorValueChip"
          onClick={() => handleCopy('hex', color.toUpperCase())}
          title="Click to copy HEX"
        >
          <div className="chipHeader">
            <span className="chipLabel">HEX</span>
            {copiedKey === 'hex' ? (
              <span className="chipCopied">Copied!</span>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
            )}
          </div>
          <span className="chipValue">{color.toUpperCase()}</span>
        </button>

        {/* RGB */}
        <button
          className="colorValueChip"
          onClick={() => handleCopy('rgb', formatRgb(color))}
          title="Click to copy RGB"
        >
          <div className="chipHeader">
            <span className="chipLabel">RGB</span>
            {copiedKey === 'rgb' ? (
              <span className="chipCopied">Copied!</span>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
            )}
          </div>
          <span className="chipValue">{formatRgb(color)}</span>
        </button>

        {/* HSL */}
        <button
          className="colorValueChip"
          onClick={() => {
            const hslObj = hexToHsl(color)
            handleCopy('hsl', hslObj ? formatHsl(hslObj) : '')
          }}
          title="Click to copy HSL"
        >
          <div className="chipHeader">
            <span className="chipLabel">HSL</span>
            {copiedKey === 'hsl' ? (
              <span className="chipCopied">Copied!</span>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
            )}
          </div>
          <span className="chipValue">{hexToHsl(color) ? formatHsl(hexToHsl(color)) : ''}</span>
        </button>

        {/* HSV */}
        <button
          className="colorValueChip"
          onClick={() => handleCopy('hsv', formatHsv(hsv))}
          title="Click to copy HSV"
        >
          <div className="chipHeader">
            <span className="chipLabel">HSV</span>
            {copiedKey === 'hsv' ? (
              <span className="chipCopied">Copied!</span>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
            )}
          </div>
          <span className="chipValue">{formatHsv(hsv)}</span>
        </button>
      </div>
    </div>
  )
}
