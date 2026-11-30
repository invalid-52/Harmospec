import React from 'react'

const SHORTCUTS = [
  { key: 'R', desc: 'Generate random chromatic specimen' },
  { key: 'C', desc: 'Copy active color HEX value' },
  { key: 'F', desc: 'Toggle current color as favorite' },
  { key: 'V', desc: 'Open color vision accessibility simulator' },
  { key: 'T', desc: 'Toggle theme (Light / Dark mode)' },
  { key: '← / →', desc: 'Nudge hue by ±5° on color wheel' },
  { key: 'Esc', desc: 'Close any active drawer or modal dialog' },
  { key: '?', desc: 'Toggle this keyboard shortcuts cheat sheet' }
]

export default function ShortcutsModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="drawerBackdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="shortcutsTitle">
      <div className="modalPanel shortcutsModalPanel" onClick={(e) => e.stopPropagation()}>
        <div className="modalHeader">
          <div className="modalTitleBlock">
            <div className="modalBadge">PRODUCTIVITY</div>
            <h2 id="shortcutsTitle" className="modalTitle">Keyboard Shortcuts</h2>
            <p className="modalSubtitle">
              Navigate and interact with HARMOSPEC at terminal speed.
            </p>
          </div>
          <button className="drawerCloseBtn" onClick={onClose} aria-label="Close shortcuts dialog">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="shortcutsList">
          {SHORTCUTS.map((sc, i) => (
            <div key={i} className="shortcutRow">
              <span className="shortcutDesc">{sc.desc}</span>
              <kbd className="shortcutBadge">{sc.key}</kbd>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
