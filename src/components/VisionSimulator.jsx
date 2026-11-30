import React, { useState } from 'react'
import { simulateColorBlindness, getContrastColor } from '../utils/colorUtils'

const DEFICIENCIES = [
  {
    id: 'deuteranopia',
    name: 'Deuteranopia',
    type: 'Green-Blind (M-Cone)',
    prevalence: '~5.0% of males',
    description: 'Absence of medium-wavelength green cones. Greens, yellows, and warm reds shift toward muted yellow-brown tones.'
  },
  {
    id: 'protanopia',
    name: 'Protanopia',
    type: 'Red-Blind (L-Cone)',
    prevalence: '~1.0% of males',
    description: 'Absence of long-wavelength red cones. Reds appear substantially darker and shift into murky ochres and grays.'
  },
  {
    id: 'tritanopia',
    name: 'Tritanopia',
    type: 'Blue-Blind (S-Cone)',
    prevalence: '~0.01% of population',
    description: 'Absence of short-wavelength blue cones. Blues appear greenish, and yellows render as light violet or pinkish gray.'
  },
  {
    id: 'achromatopsia',
    name: 'Achromatopsia',
    type: 'Monochromacy (Rod Vision)',
    prevalence: '~0.003% rare',
    description: 'Complete absence of functional cone pigments. Perception is strictly limited to grayscale luminance values.'
  },
  {
    id: 'normal',
    name: 'Normal Vision',
    type: 'Trichromacy (Standard)',
    prevalence: '91.5% of population',
    description: 'Standard three-cone photopigment perception across short, medium, and long spectral wavelengths.'
  }
]

export default function VisionSimulator({
  isOpen,
  onClose,
  activeColor,
  harmonies
}) {
  const [selectedDeficiency, setSelectedDeficiency] = useState('deuteranopia')
  const [copiedKey, setCopiedKey] = useState(null)

  if (!isOpen) return null

  const activeDef = DEFICIENCIES.find(d => d.id === selectedDeficiency) || DEFICIENCIES[0]

  const getSimulated = (hex) => {
    if (selectedDeficiency === 'normal') return hex
    return simulateColorBlindness(hex, selectedDeficiency)
  }

  const handleCopy = (key, text) => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 1400)
  }

  const complementList = harmonies?.complementary || []
  const triadicList = harmonies?.triadic || []
  const monochromaticList = harmonies?.monochromatic || []
  const analogousList = harmonies?.analogous || []

  // Reusable comparison row component
  const renderComparisonSection = (title, colorList, sectionKey) => {
    if (!colorList || colorList.length === 0) return null

    return (
      <div className="visionPaletteSection">
        <div className="paletteSectionHeader">
          <span className="paletteSectionTitle">{title}</span>
          <span className="paletteSectionCount">{colorList.length} swatches</span>
        </div>

        <div className="visionComparisonTable">
          {/* Row 1: Original */}
          <div className="comparisonRow">
            <div className="rowHeaderCol">
              <span className="rowBadge original">ORIGINAL</span>
            </div>
            <div className="swatchesTrack">
              {colorList.map((c, i) => {
                const contrast = getContrastColor(c.hex)
                const copyKey = `${sectionKey}-orig-${i}`
                const isCopied = copiedKey === copyKey
                return (
                  <button
                    key={i}
                    className={`simSwatchCard ${isCopied ? 'isCopied' : ''}`}
                    style={{ backgroundColor: c.hex, color: contrast }}
                    onClick={() => handleCopy(copyKey, c.hex.toUpperCase())}
                    title={`Copy ${c.hex.toUpperCase()}`}
                  >
                    <span className="simSwatchLabel">{c.label || `Color ${i + 1}`}</span>
                    <span className="simSwatchHex">{isCopied ? 'COPIED' : c.hex.toUpperCase()}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Row 2: Simulated */}
          <div className="comparisonRow">
            <div className="rowHeaderCol">
              <span className="rowBadge simulated">PERCEIVED</span>
            </div>
            <div className="swatchesTrack">
              {colorList.map((c, i) => {
                const simHex = getSimulated(c.hex)
                const contrast = getContrastColor(simHex)
                const copyKey = `${sectionKey}-sim-${i}`
                const isCopied = copiedKey === copyKey
                return (
                  <button
                    key={i}
                    className={`simSwatchCard ${isCopied ? 'isCopied' : ''}`}
                    style={{ backgroundColor: simHex, color: contrast }}
                    onClick={() => handleCopy(copyKey, simHex.toUpperCase())}
                    title={`Copy simulated ${simHex.toUpperCase()}`}
                  >
                    <span className="simSwatchLabel">{c.label || `Color ${i + 1}`}</span>
                    <span className="simSwatchHex">{isCopied ? 'COPIED' : simHex.toUpperCase()}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="drawerBackdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="visionSimTitle">
      <div className="modalPanel visionModalPanel" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modalHeader">
          <div className="modalTitleBlock">
            <div className="modalBadge">ACCESSIBILITY INTELLIGENCE</div>
            <h2 id="visionSimTitle" className="modalTitle">Color Vision Simulator</h2>
            <p className="modalSubtitle">
              Simulate how people with atypical cone photopigments perceive your color systems.
            </p>
          </div>
          <button className="drawerCloseBtn" onClick={onClose} aria-label="Close vision simulator">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Tab Navigation for Vision Types (Aligned Segmented Grid) */}
        <div className="visionTabsGrid">
          {DEFICIENCIES.map((def) => {
            const isSelected = selectedDeficiency === def.id
            return (
              <button
                key={def.id}
                className={`visionTabBtn ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedDeficiency(def.id)}
                role="tab"
                aria-selected={isSelected}
              >
                <span className="tabName">{def.name}</span>
                <span className="tabType">{def.type}</span>
              </button>
            )
          })}
        </div>

        {/* Modal Scrollable Body */}
        <div className="visionModalBody">
          {/* Active Deficiency Info Card */}
          <div className="deficiencyInfoCard">
            <div className="defCardHeader">
              <div className="defIdentity">
                <span className="defStatusPip" />
                <span className="defTitle">{activeDef.name}</span>
                <span className="defSubtype">{activeDef.type}</span>
              </div>
              <span className="defPrevalencePill">{activeDef.prevalence}</span>
            </div>
            <p className="defCardDesc">{activeDef.description}</p>
          </div>

          {/* Base Color Hero Transformation */}
          <div className="baseTransformationCard">
            <div className="baseTransformHeader">
              <span className="transformTitle">ACTIVE COLOR TRANSFORMATION</span>
              <span className="transformHint">Click any chip to copy HEX</span>
            </div>
            <div className="baseTransformDuo">
              {/* Original */}
              <button
                className={`baseTransformBlock ${copiedKey === 'base-orig' ? 'isCopied' : ''}`}
                style={{ backgroundColor: activeColor, color: getContrastColor(activeColor) }}
                onClick={() => handleCopy('base-orig', activeColor.toUpperCase())}
              >
                <div className="baseTransformMeta">
                  <span className="baseBadgeTag">ORIGINAL</span>
                  <span className="baseHexValue">{copiedKey === 'base-orig' ? 'COPIED!' : activeColor.toUpperCase()}</span>
                  <span className="baseRoleDesc">Trichromacy Standard</span>
                </div>
              </button>

              {/* Arrow Connector */}
              <div className="baseTransformConnector" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </div>

              {/* Perceived */}
              <button
                className={`baseTransformBlock ${copiedKey === 'base-sim' ? 'isCopied' : ''}`}
                style={{
                  backgroundColor: getSimulated(activeColor),
                  color: getContrastColor(getSimulated(activeColor))
                }}
                onClick={() => handleCopy('base-sim', getSimulated(activeColor).toUpperCase())}
              >
                <div className="baseTransformMeta">
                  <span className="baseBadgeTag">PERCEIVED</span>
                  <span className="baseHexValue">{copiedKey === 'base-sim' ? 'COPIED!' : getSimulated(activeColor).toUpperCase()}</span>
                  <span className="baseRoleDesc">{activeDef.name} Perception</span>
                </div>
              </button>
            </div>
          </div>

          {/* Palette Harmony Comparisons (Aligned Swatch Tracks) */}
          <div className="palettesComparisonList">
            {renderComparisonSection('COMPLEMENTARY RELATIONSHIP', complementList, 'comp')}
            {renderComparisonSection('TRIADIC SYSTEM', triadicList, 'triad')}
            {renderComparisonSection('ANALOGOUS SPECTRUM', analogousList, 'analog')}
            {renderComparisonSection('MONOCHROMATIC LADDER', monochromaticList, 'mono')}
          </div>
        </div>
      </div>
    </div>
  )
}
