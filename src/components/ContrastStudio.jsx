import React, { useState } from 'react'
import { getContrastRatio, getWcagRating } from '../utils/colorUtils'

export default function ContrastStudio({ activeColor, complementColor }) {
  const [sampleText, setSampleText] = useState('Harmonic Typographic Contrast')

  const ratioWhite = parseFloat(getContrastRatio(activeColor, '#ffffff'))
  const ratioBlack = parseFloat(getContrastRatio(activeColor, '#000000'))
  const ratingWhite = getWcagRating(ratioWhite)
  const ratingBlack = getWcagRating(ratioBlack)

  const ratioComplement = complementColor
    ? parseFloat(getContrastRatio(activeColor, complementColor))
    : null
  const ratingComplement = ratioComplement ? getWcagRating(ratioComplement) : null

  const getComplianceNote = (ratio) => {
    if (ratio >= 7.0) {
      return 'Passes AAA standards. Ideal for small body text (14px+), captions, and dense interfaces.'
    }
    if (ratio >= 4.5) {
      return 'Passes AA standards. Suitable for standard body text and form labels.'
    }
    if (ratio >= 3.0) {
      return 'Passes AA Large. Suitable for headings (18pt+ or 14pt bold) and graphical objects.'
    }
    return 'Fails WCAG text criteria. Insufficient contrast for readable typography; use only as accent/decorative.'
  }

  const getBadgeClass = (level) => {
    switch (level) {
      case 'AAA': return 'badge-aaa'
      case 'AA': return 'badge-aa'
      case 'AA Large': return 'badge-aa-large'
      default: return 'badge-fail'
    }
  }

  return (
    <section className="contrastStudioSection" id="contrast-check" aria-label="Contrast and Accessibility Studio">
      <div className="sectionHeaderBlock">
        <div className="sectionTag">
          <span className="sectionTagPip" />
          <span>WCAG 2.1 SPECIFICATION</span>
        </div>
        <h2 className="sectionMainTitle">CONTRAST INTELLIGENCE</h2>
        <p className="sectionSubtitle">
          Mathematical luminance ratios and accessibility thresholds for digital interface typography and design systems.
        </p>
      </div>

      <div className="contrastGrid">
        {/* Metric Card: Active vs Pure White */}
        <div className="contrastMetricCard">
          <div className="contrastCardHeader">
            <div className="contrastTargetLabel">
              <span className="contrastTargetChip" style={{ backgroundColor: '#ffffff', color: '#000000' }}>
                #FFFFFF
              </span>
              <span className="contrastTargetName">Pure White</span>
            </div>
            <span className={`wcagBadge ${getBadgeClass(ratingWhite.level)}`}>
              {ratingWhite.level}
            </span>
          </div>

          <div className="contrastRatioDisplay">
            <span className="ratioNumber">{ratioWhite.toFixed(2)}</span>
            <span className="ratioDivider">:</span>
            <span className="ratioBase">1</span>
          </div>

          <p className="contrastGuidance">{getComplianceNote(ratioWhite)}</p>

          <div className="contrastLivePreview" style={{ backgroundColor: activeColor, color: '#ffffff' }}>
            <span className="previewHeading">The quick brown fox</span>
            <span className="previewCaption">14px Regular • White on {activeColor.toUpperCase()}</span>
          </div>
        </div>

        {/* Metric Card: Active vs Pure Black */}
        <div className="contrastMetricCard">
          <div className="contrastCardHeader">
            <div className="contrastTargetLabel">
              <span className="contrastTargetChip" style={{ backgroundColor: '#000000', color: '#ffffff' }}>
                #000000
              </span>
              <span className="contrastTargetName">Absolute Black</span>
            </div>
            <span className={`wcagBadge ${getBadgeClass(ratingBlack.level)}`}>
              {ratingBlack.level}
            </span>
          </div>

          <div className="contrastRatioDisplay">
            <span className="ratioNumber">{ratioBlack.toFixed(2)}</span>
            <span className="ratioDivider">:</span>
            <span className="ratioBase">1</span>
          </div>

          <p className="contrastGuidance">{getComplianceNote(ratioBlack)}</p>

          <div className="contrastLivePreview" style={{ backgroundColor: activeColor, color: '#000000' }}>
            <span className="previewHeading">The quick brown fox</span>
            <span className="previewCaption">14px Regular • Black on {activeColor.toUpperCase()}</span>
          </div>
        </div>

        {/* Metric Card: Active vs Complementary Hue */}
        {complementColor && (
          <div className="contrastMetricCard">
            <div className="contrastCardHeader">
              <div className="contrastTargetLabel">
                <span className="contrastTargetChip" style={{ backgroundColor: complementColor, color: '#ffffff' }}>
                  {complementColor.toUpperCase()}
                </span>
                <span className="contrastTargetName">Complementary</span>
              </div>
              <span className={`wcagBadge ${getBadgeClass(ratingComplement.level)}`}>
                {ratingComplement.level}
              </span>
            </div>

            <div className="contrastRatioDisplay">
              <span className="ratioNumber">{ratioComplement.toFixed(2)}</span>
              <span className="ratioDivider">:</span>
              <span className="ratioBase">1</span>
            </div>

            <p className="contrastGuidance">{getComplianceNote(ratioComplement)}</p>

            <div className="contrastLivePreview" style={{ backgroundColor: activeColor, color: complementColor }}>
              <span className="previewHeading">The quick brown fox</span>
              <span className="previewCaption">Harmonic Pairing • {complementColor.toUpperCase()} on {activeColor.toUpperCase()}</span>
            </div>
          </div>
        )}
      </div>

      {/* Interactive UI Sandbox */}
      <div className="contrastSandboxCard">
        <div className="sandboxHeader">
          <span className="sandboxTitle">Interactive Typography Preview</span>
          <input
            type="text"
            className="sandboxTextInput"
            value={sampleText}
            onChange={(e) => setSampleText(e.target.value)}
            placeholder="Type sample text..."
            maxLength={40}
            aria-label="Sample preview text"
          />
        </div>

        <div className="sandboxDuo">
          <div className="sandboxPane lightMode">
            <span className="paneLabel">Light Surface (#F8FAFC)</span>
            <h4 style={{ color: activeColor }}>{sampleText}</h4>
            <p style={{ color: '#475569' }}>
              Sample paragraph text showing an active color button:
            </p>
            <button className="sandboxActionBtn" style={{ backgroundColor: activeColor, color: ratingWhite.level !== 'Fail' ? '#ffffff' : '#000000' }}>
              Action Button
            </button>
          </div>

          <div className="sandboxPane darkMode">
            <span className="paneLabel">Dark Surface (#0F172A)</span>
            <h4 style={{ color: activeColor }}>{sampleText}</h4>
            <p style={{ color: '#94a3b8' }}>
              Sample paragraph text showing an active color button:
            </p>
            <button className="sandboxActionBtn" style={{ backgroundColor: activeColor, color: ratingWhite.level !== 'Fail' ? '#ffffff' : '#000000' }}>
              Action Button
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
