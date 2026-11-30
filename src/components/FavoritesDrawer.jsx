import React from 'react'
import { getContrastColor, getColorName } from '../utils/colorUtils'

export default function FavoritesDrawer({
  isOpen,
  onClose,
  favorites = [],
  activeColor,
  onSelectColor,
  onRemoveFavorite,
  onClearFavorites,
  onCopyColor
}) {
  if (!isOpen) return null

  return (
    <div className="drawerBackdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="favTitle">
      <div className="drawerPanel" onClick={(e) => e.stopPropagation()}>
        {/* Drawer Header */}
        <div className="drawerHeader">
          <div className="drawerTitleArea">
            <h2 id="favTitle" className="drawerTitle">Saved Favorites</h2>
            <span className="drawerSubtitle">{favorites.length} curated {favorites.length === 1 ? 'color' : 'colors'}</span>
          </div>

          <div className="drawerHeaderActions">
            {favorites.length > 0 && (
              <button
                className="drawerActionTextBtn"
                onClick={onClearFavorites}
                title="Remove all saved favorites"
              >
                Clear all
              </button>
            )}
            <button
              className="drawerCloseBtn"
              onClick={onClose}
              aria-label="Close favorites drawer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Drawer Content */}
        <div className="drawerBody">
          {favorites.length === 0 ? (
            <div className="drawerEmptyState">
              <div className="emptyIconCircle">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </div>
              <h3>No favorites saved yet</h3>
              <p>Bookmark favorite colors by clicking the heart icon or pressing <kbd>F</kbd> on your keyboard.</p>
            </div>
          ) : (
            <div className="favoritesList">
              {favorites.map((hex) => {
                const contrast = getContrastColor(hex)
                const name = getColorName(hex)
                const isActive = hex.toLowerCase() === activeColor.toLowerCase()

                return (
                  <div
                    key={hex}
                    className={`favoriteItem ${isActive ? 'isItemActive' : ''}`}
                    style={{ '--item-color': hex }}
                  >
                    {/* Swatch preview */}
                    <button
                      className="favoriteSwatchPreview"
                      style={{ backgroundColor: hex }}
                      onClick={() => {
                        onSelectColor(hex)
                        onClose()
                      }}
                      title={`Apply ${hex.toUpperCase()}`}
                    >
                      {isActive && (
                        <span className="favoriteActiveDot" style={{ backgroundColor: contrast }} />
                      )}
                    </button>

                    {/* Information */}
                    <div
                      className="favoriteInfo"
                      onClick={() => {
                        onSelectColor(hex)
                        onClose()
                      }}
                    >
                      <span className="favoriteHex">{hex.toUpperCase()}</span>
                      <span className="favoriteName">{name}</span>
                    </div>

                    {/* Actions */}
                    <div className="favoriteActions">
                      <button
                        className="favActionIconBtn"
                        onClick={() => onCopyColor(hex.toUpperCase())}
                        title="Copy HEX"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                        </svg>
                      </button>

                      <button
                        className="favActionIconBtn delete"
                        onClick={() => onRemoveFavorite(hex)}
                        title="Remove from favorites"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
