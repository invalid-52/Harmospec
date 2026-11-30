import React from 'react'

export default function RecentColors({
  recents = [],
  currentColor,
  onSelectColor,
  onClear
}) {
  if (!recents || recents.length <= 1) return null

  // Exclude current color from the list to show true history
  const history = recents.filter(c => c.toLowerCase() !== currentColor.toLowerCase())
  if (history.length === 0) return null

  return (
    <div className="recentColorsContainer" aria-label="Recent color history">
      <div className="recentHeader">
        <span className="recentHeading">PALETTE HISTORY</span>
        {onClear && history.length > 3 && (
          <button className="recentClearBtn" onClick={onClear} title="Clear history">
            Clear
          </button>
        )}
      </div>

      <div className="recentChipStrip" role="list">
        {history.map((hex, index) => (
          <button
            key={`${hex}-${index}`}
            className="recentChip"
            style={{ backgroundColor: hex }}
            onClick={() => onSelectColor(hex)}
            title={`Restore ${hex.toUpperCase()}`}
            aria-label={`Restore color ${hex.toUpperCase()}`}
            role="listitem"
          >
            <span className="recentChipTooltip">{hex.toUpperCase()}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
