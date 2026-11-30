import React from 'react'

export default function Header({
  activeColor,
  favoritesCount = 0,
  theme = 'dark',
  onToggleTheme,
  onOpenFavorites,
  onOpenVisionSimulator,
  onOpenExport,
  onOpenShortcuts,
  onShare,
  shareCopied
}) {
  return (
    <header className="brandHeader">
      <div className="brandHeaderInner">
        {/* Left: Brand Wordmark */}
        <div className="brandIdentity">
          <div className="brandWordmark" tabIndex={0} aria-label="HARMOSPEC">
            <span className="brandHarmo">HARMO</span>
            <span className="brandSpec">SPEC</span>
          </div>
          <div className="brandDivider" aria-hidden="true" />
          <div className="brandBadge">
            <span
              className="activeColorPip"
              style={{ backgroundColor: activeColor, boxShadow: `0 0 8px ${activeColor}` }}
              aria-hidden="true"
            />
            <span className="brandDescriptor">COLOR HARMONY INTELLIGENCE</span>
          </div>
        </div>

        {/* Right: Quick Action Controls */}
        <nav className="headerNav" aria-label="Tool actions">
          <button
            className="navBtn"
            onClick={onOpenFavorites}
            title="Saved favorites (F)"
            aria-label={`Favorites (${favoritesCount} saved)`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill={favoritesCount > 0 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
            <span className="navBtnLabel">Favorites</span>
            {favoritesCount > 0 && <span className="navBadge">{favoritesCount}</span>}
          </button>

          <button
            className="navBtn"
            onClick={onOpenVisionSimulator}
            title="Color vision simulator (V)"
            aria-label="Color vision simulator"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span className="navBtnLabel">Vision</span>
          </button>

          <button
            className="navBtn"
            onClick={onOpenExport}
            title="Export CSS, JSON, Tailwind (E)"
            aria-label="Export palette options"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span className="navBtnLabel">Export</span>
          </button>

          <button
            className="navBtn"
            onClick={onShare}
            title="Copy shareable palette URL"
            aria-label="Share palette URL"
          >
            {shareCopied ? (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className="navBtnLabel">Copied!</span>
              </>
            ) : (
              <>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
                <span className="navBtnLabel">Share</span>
              </>
            )}
          </button>

          <button
            className="navBtn iconOnly themeToggleBtn"
            onClick={onToggleTheme}
            title={theme === 'dark' ? "Switch to Light Theme (T)" : "Switch to Dark Theme (T)"}
            aria-label={theme === 'dark' ? "Switch to Light Theme" : "Switch to Dark Theme"}
          >
            {theme === 'dark' ? (
              /* Sun icon for light mode switch */
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              /* Moon icon for dark mode switch */
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>

          <button
            className="navBtn iconOnly"
            onClick={onOpenShortcuts}
            title="Keyboard shortcuts (?)"
            aria-label="View keyboard shortcuts"
          >
            <span className="shortcutKeyHint">?</span>
          </button>
        </nav>
      </div>
    </header>
  )
}
