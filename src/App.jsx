import { useState, useMemo, useCallback, useEffect } from 'react'
import Header from './components/Header'
import ColorWorkspace from './components/ColorWorkspace'
import HarmonyLab from './components/HarmonyLab'
import ContrastStudio from './components/ContrastStudio'
import VisionSimulator from './components/VisionSimulator'
import ExportModal from './components/ExportModal'
import FavoritesDrawer from './components/FavoritesDrawer'
import ShortcutsModal from './components/ShortcutsModal'
import Toast from './components/Toast'
import Footer from './components/Footer'
import {
  getAllHarmonies,
  getContrastColor,
  hexToHsl
} from './utils/colorUtils'

const DEFAULT_COLOR = '#6366f1'

export default function App() {
  // 1. Initial color from URL hash or default
  const getInitialColor = () => {
    const hash = window.location.hash.replace(/^#/, '').trim()
    if (/^[0-9A-Fa-f]{6}$/.test(hash)) {
      return '#' + hash.toLowerCase()
    }
    return DEFAULT_COLOR
  }

  const [color, setColor] = useState(getInitialColor)
  const [copiedId, setCopiedId] = useState(null)
  const [toast, setToast] = useState(null)
  const [shareCopied, setShareCopied] = useState(false)
  const [harmonyOverlay, setHarmonyOverlay] = useState(null)

  // Theme state: 'dark' (obsidian) | 'light' (white studio)
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('harmospec_theme')
      if (saved === 'light' || saved === 'dark') return saved
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })

  // Modals & Drawers
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false)
  const [isVisionSimulatorOpen, setIsVisionSimulatorOpen] = useState(false)
  const [isExportOpen, setIsExportOpen] = useState(false)
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false)

  // Favorites in localStorage
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('harmospec_favorites')
      return saved ? JSON.parse(saved) : ['#6366f1', '#ec4899', '#10b981', '#f59e0b']
    } catch {
      return ['#6366f1', '#ec4899']
    }
  })

  // Recent colors in localStorage
  const [recentColors, setRecentColors] = useState(() => {
    try {
      const saved = localStorage.getItem('harmospec_recents')
      return saved ? JSON.parse(saved) : [DEFAULT_COLOR]
    } catch {
      return [DEFAULT_COLOR]
    }
  })

  // Memoized color calculations
  const harmonies = useMemo(() => getAllHarmonies(color), [color])
  const contrast = useMemo(() => getContrastColor(color), [color])
  const isFavorite = favorites.some(f => f.toLowerCase() === color.toLowerCase())

  // Show non-blocking toast
  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type })
    setTimeout(() => {
      setToast(null)
    }, 2800)
  }, [])

  // Sync theme with HTML document attribute & localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('harmospec_theme', theme)
    } catch (e) {
      console.error(e)
    }
  }, [theme])

  // Toggle theme handler
  const handleToggleTheme = useCallback(() => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark'
      showToast(`Switched to ${next === 'dark' ? 'Dark' : 'White'} Theme`, 'info')
      return next
    })
  }, [showToast])

  // Sync active color with URL hash
  useEffect(() => {
    const hexClean = color.replace(/^#/, '').toLowerCase()
    window.history.replaceState(null, '', `#${hexClean}`)
  }, [color])

  // Sync active color with document CSS variables
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--active-color', color)
    root.style.setProperty('--active-color-soft', theme === 'dark' ? `${color}18` : `${color}12`)
    root.style.setProperty('--active-color-glow', theme === 'dark' ? `${color}38` : `${color}22`)
    root.style.setProperty('--active-contrast', contrast)
  }, [color, contrast, theme])

  // Save favorites to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('harmospec_favorites', JSON.stringify(favorites))
    } catch (e) {
      console.error(e)
    }
  }, [favorites])

  // Track recent colors history
  useEffect(() => {
    setRecentColors(prev => {
      const filtered = prev.filter(c => c.toLowerCase() !== color.toLowerCase())
      const updated = [color, ...filtered].slice(0, 16)
      try {
        localStorage.setItem('harmospec_recents', JSON.stringify(updated))
      } catch (e) {
        console.error(e)
      }
      return updated
    })
  }, [color])

  // Toggle favorite
  const handleToggleFavorite = useCallback(() => {
    if (isFavorite) {
      setFavorites(prev => prev.filter(f => f.toLowerCase() !== color.toLowerCase()))
      showToast(`Removed ${color.toUpperCase()} from favorites`, 'info')
    } else {
      setFavorites(prev => [color, ...prev].slice(0, 30))
      showToast(`Saved ${color.toUpperCase()} to favorites`, 'success')
    }
  }, [color, isFavorite, showToast])

  const handleRemoveFavorite = useCallback((hex) => {
    setFavorites(prev => prev.filter(f => f.toLowerCase() !== hex.toLowerCase()))
  }, [])

  const handleClearFavorites = useCallback(() => {
    setFavorites([])
    showToast('Cleared all favorites', 'info')
  }, [showToast])

  const handleClearRecents = useCallback(() => {
    setRecentColors([color])
    showToast('Cleared recent history', 'info')
  }, [color, showToast])

  // Copy swatch feedback
  const handleCopySwatch = useCallback((swatchId, text) => {
    navigator.clipboard.writeText(text)
    setCopiedId(swatchId)
    showToast(`Copied ${text}`, 'success')
    setTimeout(() => {
      setCopiedId(null)
    }, 1500)
  }, [showToast])

  // Random color with smooth transition
  const handleRandom = useCallback(() => {
    const randomHex = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')
    setColor(randomHex)
  }, [])

  // Reset to default
  const handleReset = useCallback(() => {
    setColor(DEFAULT_COLOR)
    showToast('Reset to default indigo (#6366F1)', 'info')
  }, [showToast])

  // Eyedropper API
  const handleEyedropper = useCallback(async () => {
    if (!window.EyeDropper) {
      showToast('Eyedropper API is not supported in this browser. Try Chrome, Edge, or Opera.', 'error')
      return
    }
    try {
      const eyeDropper = new window.EyeDropper()
      const result = await eyeDropper.open()
      if (result && result.sRGBHex) {
        setColor(result.sRGBHex.toLowerCase())
        showToast(`Sampled ${result.sRGBHex.toUpperCase()}`, 'success')
      }
    } catch {
      // User cancelled picker
    }
  }, [showToast])

  // Share URL
  const handleShare = useCallback(() => {
    const url = window.location.href
    navigator.clipboard.writeText(url)
    setShareCopied(true)
    showToast('Shareable link copied to clipboard!', 'success')
    setTimeout(() => {
      setShareCopied(false)
    }, 2000)
  }, [showToast])

  // Keyboard shortcuts listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore when focused in text inputs
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName) || e.target.isContentEditable) {
        return
      }

      if (e.key === 'Escape') {
        setIsFavoritesOpen(false)
        setIsVisionSimulatorOpen(false)
        setIsExportOpen(false)
        setIsShortcutsOpen(false)
        return
      }

      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault()
        handleRandom()
        return
      }

      if (e.key === 'c' || e.key === 'C') {
        e.preventDefault()
        navigator.clipboard.writeText(color.toUpperCase())
        showToast(`Copied ${color.toUpperCase()}`, 'success')
        return
      }

      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault()
        handleToggleFavorite()
        return
      }

      if (e.key === 'e' || e.key === 'E') {
        e.preventDefault()
        setIsExportOpen(prev => !prev)
        return
      }

      if (e.key === 'v' || e.key === 'V') {
        e.preventDefault()
        setIsVisionSimulatorOpen(prev => !prev)
        return
      }

      if (e.key === 't' || e.key === 'T') {
        e.preventDefault()
        handleToggleTheme()
        return
      }

      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault()
        setIsShortcutsOpen(prev => !prev)
        return
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [color, handleRandom, handleToggleFavorite, handleToggleTheme, showToast])

  return (
    <div className={`harmospecRoot theme-${theme}`} data-theme={theme}>
      {/* Dynamic Ambient Environment derived from active color */}
      <div
        className="ambientDynamicGlow"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${color}${theme === 'dark' ? '1c' : '12'} 0%, transparent 65%)`
        }}
        aria-hidden="true"
      />

      {/* Top Navigation & Brand Header */}
      <Header
        activeColor={color}
        favoritesCount={favorites.length}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenVisionSimulator={() => setIsVisionSimulatorOpen(true)}
        onOpenExport={() => setIsExportOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onShare={handleShare}
        shareCopied={shareCopied}
      />

      {/* Main Experience Flow */}
      <main className="harmospecMain">
        {/* 1. Primary Color Workspace (Hero) */}
        <ColorWorkspace
          color={color}
          onChange={setColor}
          onRandom={handleRandom}
          onReset={handleReset}
          onEyedropper={handleEyedropper}
          isFavorite={isFavorite}
          onToggleFavorite={handleToggleFavorite}
          recentColors={recentColors}
          onClearRecents={handleClearRecents}
          harmonyOverlay={harmonyOverlay}
          onCopySuccess={(msg) => showToast(msg, 'success')}
          theme={theme}
        />

        {/* 2. Visual Harmony Laboratory */}
        <HarmonyLab
          harmonies={harmonies}
          onCopy={handleCopySwatch}
          copiedId={copiedId}
          onMakeActive={(newHex) => {
            setColor(newHex)
            showToast(`Promoted ${newHex.toUpperCase()} to base color`, 'info')
          }}
          onHoverHarmony={setHarmonyOverlay}
          onLeaveHarmony={() => setHarmonyOverlay(null)}
        />

        {/* 3. WCAG & Contrast Intelligence */}
        <ContrastStudio
          activeColor={color}
          complementColor={harmonies?.complementary?.[1]?.hex}
        />
      </main>

      {/* Modals & Slide-over Drawers */}
      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        activeColor={color}
        onSelectColor={setColor}
        onRemoveFavorite={handleRemoveFavorite}
        onClearFavorites={handleClearFavorites}
        onCopyColor={(hex) => {
          navigator.clipboard.writeText(hex)
          showToast(`Copied ${hex}`, 'success')
        }}
      />

      <VisionSimulator
        isOpen={isVisionSimulatorOpen}
        onClose={() => setIsVisionSimulatorOpen(false)}
        activeColor={color}
        harmonies={harmonies}
      />

      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        harmonies={harmonies}
        activeColor={color}
        onCopySuccess={(msg) => showToast(msg, 'success')}
      />

      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      {/* Non-blocking Feedback Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Refined Studio Footer */}
      <Footer activeColor={color} />
    </div>
  )
}
