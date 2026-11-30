import React, { useState } from 'react'
import {
  generateCssVariables,
  generateTailwindConfig,
  generateJsonPalette,
  generateSvgPalette
} from '../utils/colorUtils'

export default function ExportModal({
  isOpen,
  onClose,
  harmonies,
  activeColor,
  onCopySuccess
}) {
  const [activeTab, setActiveTab] = useState('css')
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const cssContent = generateCssVariables(harmonies, activeColor)
  const tailwindContent = generateTailwindConfig(harmonies, activeColor)
  const jsonContent = generateJsonPalette(harmonies, activeColor)
  const svgContent = generateSvgPalette(harmonies, activeColor)

  const hexListContent = Object.entries(harmonies)
    .map(([type, colors]) => `# ${type.toUpperCase()}\n${colors.map(c => c.hex.toUpperCase()).join(', ')}`)
    .join('\n\n')

  let currentCode = ''
  let fileExtension = 'txt'
  let mimeType = 'text/plain'

  switch (activeTab) {
    case 'css':
      currentCode = cssContent
      fileExtension = 'css'
      mimeType = 'text/css'
      break
    case 'tailwind':
      currentCode = tailwindContent
      fileExtension = 'js'
      mimeType = 'application/javascript'
      break
    case 'json':
      currentCode = jsonContent
      fileExtension = 'json'
      mimeType = 'application/json'
      break
    case 'svg':
      currentCode = svgContent
      fileExtension = 'svg'
      mimeType = 'image/svg+xml'
      break
    case 'hex':
      currentCode = hexListContent
      fileExtension = 'txt'
      mimeType = 'text/plain'
      break
    default:
      currentCode = cssContent
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode)
    setCopied(true)
    if (onCopySuccess) {
      onCopySuccess(`${activeTab.toUpperCase()} snippet copied to clipboard!`)
    }
    setTimeout(() => setCopied(false), 1500)
  }

  const handleDownload = () => {
    const blob = new Blob([currentCode], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `harmospec-palette-${activeColor.replace('#', '')}.${fileExtension}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    if (onCopySuccess) {
      onCopySuccess(`Downloaded harmospec-palette.${fileExtension}`)
    }
  }

  return (
    <div className="drawerBackdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="exportTitle">
      <div className="modalPanel exportModalPanel" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modalHeader">
          <div className="modalTitleBlock">
            <div className="modalBadge">DEVELOPER TOOLS</div>
            <h2 id="exportTitle" className="modalTitle">Export Color System</h2>
            <p className="modalSubtitle">
              Generate production-ready design tokens, configurations, and vector assets.
            </p>
          </div>
          <button className="drawerCloseBtn" onClick={onClose} aria-label="Close export dialog">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Tab Selection */}
        <div className="exportTabs">
          <button
            className={`exportTabBtn ${activeTab === 'css' ? 'active' : ''}`}
            onClick={() => setActiveTab('css')}
          >
            CSS Tokens
          </button>
          <button
            className={`exportTabBtn ${activeTab === 'tailwind' ? 'active' : ''}`}
            onClick={() => setActiveTab('tailwind')}
          >
            Tailwind CSS
          </button>
          <button
            className={`exportTabBtn ${activeTab === 'json' ? 'active' : ''}`}
            onClick={() => setActiveTab('json')}
          >
            JSON Schema
          </button>
          <button
            className={`exportTabBtn ${activeTab === 'svg' ? 'active' : ''}`}
            onClick={() => setActiveTab('svg')}
          >
            SVG Palette
          </button>
          <button
            className={`exportTabBtn ${activeTab === 'hex' ? 'active' : ''}`}
            onClick={() => setActiveTab('hex')}
          >
            Raw HEX
          </button>
        </div>

        {/* Code Preview Box */}
        <div className="codePreviewBox">
          <pre className="codeContent">
            <code>{currentCode}</code>
          </pre>
        </div>

        {/* Action Controls */}
        <div className="modalActionFooter">
          <div className="footerInfo">
            <span className="fileInfo">File: harmospec-palette.{fileExtension}</span>
          </div>
          <div className="footerButtons">
            <button className="modalBtn secondary" onClick={handleDownload}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download File</span>
            </button>

            <button className="modalBtn primary" onClick={handleCopy}>
              {copied ? (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                  <span>Copy Snippet</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
