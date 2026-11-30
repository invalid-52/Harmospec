import React from 'react'
import ColorWheel from './ColorWheel'
import ActiveColorCard from './ActiveColorCard'
import RecentColors from './RecentColors'

export default function ColorWorkspace({
  color,
  onChange,
  onRandom,
  onReset,
  onEyedropper,
  isFavorite,
  onToggleFavorite,
  recentColors,
  onClearRecents,
  harmonyOverlay,
  onCopySuccess,
  theme = 'dark'
}) {
  return (
    <section className="workspaceSection" aria-label="Color Selection Workspace">
      {/* Dynamic Ambient Backlight derived from active color */}
      <div
        className="workspaceAmbientAura"
        style={{
          background: `radial-gradient(ellipse at 50% 10%, ${color}22 0%, transparent 70%)`
        }}
        aria-hidden="true"
      />

      <div className="workspaceInner">
        {/* Color Wheel Instrument Column */}
        <div className="workspaceWheelCol">
          <div className="wheelSurfacePlate">
            <ColorWheel
              color={color}
              onChange={onChange}
              size={280}
              harmonyOverlay={harmonyOverlay}
              theme={theme}
            />
          </div>
        </div>

        {/* Active Color Info & Controls Column */}
        <div className="workspaceStageCol">
          <ActiveColorCard
            color={color}
            onChange={onChange}
            onRandom={onRandom}
            onReset={onReset}
            onEyedropper={onEyedropper}
            isFavorite={isFavorite}
            onToggleFavorite={onToggleFavorite}
            onCopySuccess={onCopySuccess}
          />

          {/* Palette History / Recent Colors */}
          <RecentColors
            recents={recentColors}
            currentColor={color}
            onSelectColor={onChange}
            onClear={onClearRecents}
          />
        </div>
      </div>

      {/* Hidden Native Input */}
      <input
        type="color"
        value={color}
        onChange={(e) => onChange(e.target.value)}
        className="accessibleHiddenInput"
        aria-label="Native color selector fallback"
      />
    </section>
  )
}
