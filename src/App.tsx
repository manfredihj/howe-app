import React, { useEffect, useState } from 'react'
import { GameCanvas } from './game/GameCanvas'
import { Room } from './components/Room'

interface CountrySelection {
  country: string
  animal: string
}

export default function App() {
  const [selection, setSelection] = useState<CountrySelection | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedMenu, setSelectedMenu] = useState<'howe' | 'emotions' | null>(null)
  const [currentPage, setCurrentPage] = useState<'map' | 'room'>('map')

  useEffect(() => {
    const handler = (e: any) => {
      const detail = e.detail
      setSelection(detail ? { country: detail.country, animal: detail.animal } : null)
    }
    window.addEventListener('country:select', handler as EventListener)
    return () => window.removeEventListener('country:select', handler as EventListener)
  }, [])

  useEffect(() => {
    const handler = (e: any) => {
      setMenuOpen(true)
    }
    window.addEventListener('menu:open', handler as EventListener)
    return () => window.removeEventListener('menu:open', handler as EventListener)
  }, [])

  const handleMenuClose = () => {
    setMenuOpen(false)
    setSelectedMenu(null)
  }

  const handleMenuSelect = (menu: 'howe' | 'emotions') => {
    setSelectedMenu(menu)
  }

  const navigateToRoom = () => {
    setCurrentPage('room')
    handleMenuClose()
  }

  const navigateToMap = () => {
    setCurrentPage('map')
  }

  return (
    <div style={styles.app}>
      <main style={styles.main}>
        {currentPage === 'map' ? <GameCanvas /> : <Room onBack={navigateToMap} />}

        {/* Menú lateral */}
        {menuOpen && (
          <>
            <div style={styles.overlay} onClick={handleMenuClose} />
            <div style={styles.sideMenu}>
              {!selectedMenu ? (
                <>
                  <button style={styles.backBtn} onClick={handleMenuClose}>
                    ←
                  </button>
                  <div style={styles.menuContent}>
                    <button style={styles.menuOption} onClick={() => handleMenuSelect('emotions')}>
                      <div style={styles.menuOptionLeft}>
                        <div style={styles.menuTitle}>MIS EMOCIONES</div>
                      </div>
                    </button>
                    <div style={styles.divider}></div>
                    <button style={styles.menuOption} onClick={() => handleMenuSelect('howe')}>
                      <div style={styles.menuOptionRight}>
                        <div style={styles.howeAvatar}>
                          <span style={styles.howeEmoji}>👦</span>
                        </div>
                        <div style={styles.menuTitle}>MI HOWE</div>
                      </div>
                    </button>
                  </div>
                </>
              ) : selectedMenu === 'howe' ? (
                <div style={styles.subMenuContent}>
                  <button style={styles.backBtn} onClick={() => setSelectedMenu(null)}>
                    ←
                  </button>
                  <h2 style={styles.subMenuTitle}>MI HOWE</h2>
                  <div style={styles.howeAvatarLarge}>
                    <span style={styles.howeLargeEmoji}>👦</span>
                  </div>
                  <p style={styles.subMenuText}>Personaliza tu avatar Howe</p>
                  <button style={styles.btnPrimary} onClick={navigateToRoom}>
                    Personalizar mi avatar
                  </button>
                </div>
              ) : (
                <div style={styles.subMenuContent}>
                  <button style={styles.backBtn} onClick={() => setSelectedMenu(null)}>
                    ←
                  </button>
                  <h2 style={styles.subMenuTitle}>MIS EMOCIONES</h2>
                  <p style={styles.subMenuText}>¿Cómo te sientes hoy?</p>
                  <div style={styles.emotionsGrid}>
                    <button style={styles.emotionBtn}>😊 Feliz</button>
                    <button style={styles.emotionBtn}>😢 Triste</button>
                    <button style={styles.emotionBtn}>😠 Enojado</button>
                    <button style={styles.emotionBtn}>😰 Ansioso</button>
                    <button style={styles.emotionBtn}>😌 Tranquilo</button>
                    <button style={styles.emotionBtn}>😴 Cansado</button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {/* Diálogo de país */}
        {selection && (
          <div style={styles.dialog}>
            <div style={styles.dialogHeader}>
              <strong>¡Viajaste a {selection.country}!</strong>
              <button style={styles.closeBtn} onClick={() => setSelection(null)}>✕</button>
            </div>
            <p style={styles.dialogText}>
              Conociste a un {selection.animal}. ¿Quieres aprender más sobre este país?
            </p>
            <div style={styles.dialogActions}>
              <button style={styles.btnPrimary}>Explorar {selection.country}</button>
              <button style={styles.btnSecondary} onClick={() => setSelection(null)}>Volver al mapa</button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  app: {
    fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
    background: 'linear-gradient(180deg, #87CEEB 0%, #B0E0E6 100%)',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden'
  },
  main: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    position: 'relative'
  },
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.5)',
    zIndex: 999
  },
  sideMenu: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: 320,
    height: '100vh',
    background: '#E8F4F8',
    boxShadow: '2px 0 16px rgba(0,0,0,0.2)',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    animation: 'slideIn 0.3s ease-out'
  },
  backBtn: {
    position: 'absolute',
    top: 20,
    left: 20,
    width: 50,
    height: 50,
    borderRadius: '50%',
    background: '#FFFFFF',
    border: '2px solid #2196F3',
    fontSize: 24,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#2196F3',
    fontWeight: 'bold',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s'
  },
  menuContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    marginTop: 80
  },
  menuOption: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: 20,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.2s'
  },
  menuOptionLeft: {
    textAlign: 'center',
    width: '100%'
  },
  menuOptionRight: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 20,
    width: '100%'
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1565C0',
    letterSpacing: 1
  },
  divider: {
    height: 2,
    background: 'repeating-linear-gradient(to right, #90CAF9 0, #90CAF9 10px, transparent 10px, transparent 20px)',
    margin: '0 20px'
  },
  howeAvatar: {
    width: 120,
    height: 120,
    borderRadius: '50%',
    background: '#FFFFFF',
    border: '4px solid #2196F3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
  },
  howeEmoji: {
    fontSize: 60
  },
  subMenuContent: {
    flex: 1,
    padding: '100px 30px 30px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 20
  },
  subMenuTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1565C0',
    margin: 0
  },
  subMenuText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center'
  },
  howeAvatarLarge: {
    width: 180,
    height: 180,
    borderRadius: '50%',
    background: '#FFFFFF',
    border: '4px solid #2196F3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 6px 20px rgba(0,0,0,0.2)'
  },
  howeLargeEmoji: {
    fontSize: 100
  },
  emotionsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 12,
    width: '100%',
    marginTop: 20
  },
  emotionBtn: {
    background: '#FFFFFF',
    border: '2px solid #2196F3',
    borderRadius: 12,
    padding: '16px 12px',
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1565C0',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
  },
  dialog: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    background: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
    minWidth: 320,
    maxWidth: 400,
    zIndex: 1000
  },
  dialogHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    fontSize: 20,
    color: '#333'
  },
  dialogText: {
    color: '#666',
    fontSize: 14,
    lineHeight: 1.6,
    marginBottom: 20
  },
  closeBtn: {
    background: 'transparent',
    border: 'none',
    fontSize: 24,
    cursor: 'pointer',
    color: '#999',
    padding: 0,
    width: 30,
    height: 30,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    transition: 'background 0.2s'
  },
  dialogActions: {
    display: 'flex',
    gap: 10,
    flexDirection: 'column'
  },
  btnPrimary: {
    background: '#4CAF50',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: 12,
    padding: '12px 20px',
    fontSize: 14,
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    boxShadow: '0 2px 8px rgba(76,175,80,0.3)'
  },
  btnSecondary: {
    background: '#F5F5F5',
    color: '#666',
    border: '2px solid #E0E0E0',
    borderRadius: 12,
    padding: '12px 20px',
    fontSize: 14,
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'transform 0.2s'
  }
}