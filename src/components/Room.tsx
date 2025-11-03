import React, { useState } from 'react'

interface RoomProps {
  onBack: () => void
}

interface AvatarCustomization {
  hair: number
  shirt: number
  pants: number
  shoes: number
  skin: number
  eyes: number
  mouth: number
}

export const Room: React.FC<RoomProps> = ({ onBack }) => {
  const [showCustomizer, setShowCustomizer] = useState(false)
  const [customization, setCustomization] = useState<AvatarCustomization>({
    hair: 0,
    shirt: 0,
    pants: 0,
    shoes: 0,
    skin: 0,
    eyes: 0,
    mouth: 0
  })

  // Por ahora solo tenemos 1 opción de cada, pero dejamos la estructura para expandir
  const hairOptions = [1]
  const shirtOptions = [1]
  const pantsOptions = [1]
  const shoesOptions = [1]
  const skinOptions = [1]
  const eyesOptions = [1]
  const mouthOptions = [1]

  const changeCustomization = (part: keyof AvatarCustomization, direction: 'next' | 'prev') => {
    setCustomization(prev => {
      let maxOptions = 1
      switch (part) {
        case 'hair': maxOptions = hairOptions.length; break
        case 'shirt': maxOptions = shirtOptions.length; break
        case 'pants': maxOptions = pantsOptions.length; break
        case 'shoes': maxOptions = shoesOptions.length; break
        case 'skin': maxOptions = skinOptions.length; break
        case 'eyes': maxOptions = eyesOptions.length; break
        case 'mouth': maxOptions = mouthOptions.length; break
      }

      let newValue = prev[part]

      if (direction === 'next') {
        newValue = (newValue + 1) % maxOptions
      } else {
        newValue = newValue === 0 ? maxOptions - 1 : newValue - 1
      }

      return { ...prev, [part]: newValue }
    })
  }

  return (
    <div style={styles.roomContainer}>
      {/* SVG de fondo de la habitación */}
      <img src="/assets/room-background.svg" alt="Room" style={styles.roomBackground} />

      {/* Botón de casa para volver */}
      <button style={styles.homeBtn} onClick={onBack}>
        🏠
      </button>

      {/* Botón de personalización */}
      <button style={styles.customizeBtn} onClick={() => setShowCustomizer(!showCustomizer)}>
        🎨
      </button>

      {/* Avatar del personaje */}
      <div style={styles.avatarContainer}>
        <div style={styles.nameTag}>julian</div>
        <div style={styles.avatar}>
          {/* Avatar usando SVGs */}
          <div style={styles.svgAvatarContainer}>
            <img src={`/assets/boy/boySkin${skinOptions[customization.skin]}.svg`} alt="Skin" style={styles.avatarLayer} />
            <img src={`/assets/boy/boyHair${hairOptions[customization.hair]}.svg`} alt="Hair" style={styles.avatarLayer} />
            <img src={`/assets/boy/boyEyes${eyesOptions[customization.eyes]}.svg`} alt="Eyes" style={styles.avatarLayer} />
            <img src={`/assets/boy/boyMouth${mouthOptions[customization.mouth]}.svg`} alt="Mouth" style={styles.avatarLayer} />
            <img src={`/assets/boy/boyShirt${shirtOptions[customization.shirt]}.svg`} alt="Shirt" style={styles.avatarLayer} />
            <img src={`/assets/boy/boyPants${pantsOptions[customization.pants]}.svg`} alt="Pants" style={styles.avatarLayer} />
            <img src={`/assets/boy/boyShoes${shoesOptions[customization.shoes]}.svg`} alt="Shoes" style={styles.avatarLayer} />
          </div>
        </div>
      </div>

      {/* Panel de personalización */}
      {showCustomizer && (
        <div style={styles.customizerPanel}>
          <h3 style={styles.customizerTitle}>Diseña tu personaje</h3>

          {/* Selector de Avatares */}
          <div style={styles.avatarSelector}>
            <button style={styles.avatarOption}>👧</button>
            <button style={{ ...styles.avatarOption, ...styles.avatarOptionActive }}>👦</button>
          </div>

          {/* Controles de personalización */}
          <div style={styles.customizationControls}>
            <p style={styles.infoText}>¡Tu avatar Howe está listo!</p>
            <p style={styles.infoText2}>Próximamente podrás personalizarlo con más opciones de ropa, pelo y accesorios.</p>
          </div>
        </div>
      )}
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  roomContainer: {
    width: '100%',
    height: '100vh',
    position: 'relative',
    overflow: 'hidden',
    background: '#B5C3C9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  roomBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    zIndex: 1
  },
  homeBtn: {
    position: 'absolute',
    top: 20,
    left: 20,
    width: 60,
    height: 60,
    borderRadius: '50%',
    background: '#FFFFFF',
    border: '3px solid #FFD700',
    fontSize: 32,
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  customizeBtn: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: '50%',
    background: '#64B5F6',
    border: '3px solid #FFFFFF',
    fontSize: 32,
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  room: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
  },
  wall: {
    flex: 1,
    background: '#B0BEC5',
    position: 'relative',
    display: 'flex',
    justifyContent: 'space-between'
  },
  door: {
    position: 'absolute',
    bottom: 0
  },
  doorFrame: {
    width: 120,
    height: 200,
    background: '#8D6E63',
    border: '4px solid #5D4037',
    borderRadius: '8px 8px 0 0',
    position: 'relative',
    boxShadow: 'inset 0 0 20px rgba(0,0,0,0.2)'
  },
  doorPanel: {
    width: '80%',
    height: '45%',
    background: '#A1887F',
    border: '3px solid #6D4C41',
    margin: '20px auto',
    borderRadius: 4
  },
  doorHandle: {
    width: 8,
    height: 8,
    background: '#FFD700',
    borderRadius: '50%',
    position: 'absolute',
    right: 20,
    top: '50%'
  },
  toyBox: {
    position: 'absolute',
    bottom: -80,
    left: '50%',
    transform: 'translateX(-50%)',
    width: 100
  },
  toyBoxLid: {
    width: '100%',
    height: 20,
    background: '#FF9800',
    border: '3px solid #E65100',
    borderRadius: '8px 8px 0 0'
  },
  toyBoxBody: {
    width: '100%',
    height: 60,
    background: '#FFA726',
    border: '3px solid #E65100',
    borderTop: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: '0 5px'
  },
  floor: {
    height: '55%',
    background: '#D7CCC8',
    position: 'relative',
    borderTop: '4px solid #8D6E63',
    backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 100px, rgba(141,110,99,0.1) 100px, rgba(141,110,99,0.1) 101px)'
  },
  carpet: {
    position: 'absolute',
    bottom: '25%',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 300,
    height: 150,
    background: 'radial-gradient(ellipse, #F5DEB3 0%, #DEB887 50%, #D2B48C 100%)',
    borderRadius: '50%',
    opacity: 0.6,
    boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
  },
  avatarContainer: {
    position: 'absolute',
    bottom: '15%',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    zIndex: 10
  },
  nameTag: {
    background: '#FFFFFF',
    padding: '6px 16px',
    borderRadius: 12,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    zIndex: 11
  },
  avatar: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
    zIndex: 10
  },
  avatarHead: {
    width: 80,
    height: 80,
    background: '#FFE0BD',
    borderRadius: '50%',
    position: 'relative',
    border: '3px solid #F4A460'
  },
  avatarHair: {
    position: 'absolute',
    top: -10,
    left: '50%',
    transform: 'translateX(-50%)',
    fontSize: 50
  },
  avatarFace: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    marginTop: 5
  },
  avatarEyes: {
    display: 'flex',
    gap: 20,
    marginBottom: 5
  },
  eye: {
    width: 8,
    height: 8,
    background: '#000',
    borderRadius: '50%'
  },
  avatarMouth: {
    width: 20,
    height: 10,
    borderBottom: '3px solid #000',
    borderRadius: '0 0 50% 50%',
    margin: '0 auto'
  },
  avatarBody: {
    width: 60,
    height: 70,
    background: '#4ECDC4',
    borderRadius: '12px 12px 8px 8px',
    position: 'relative',
    border: '3px solid #45B7D1'
  },
  avatarArms: {
    position: 'relative'
  },
  arm: {
    position: 'absolute',
    width: 20,
    height: 60,
    background: '#FFE0BD',
    borderRadius: 10,
    top: 5,
    border: '2px solid #F4A460'
  },
  avatarLegs: {
    display: 'flex',
    gap: 8
  },
  leg: {
    width: 22,
    height: 50,
    background: '#2C3E50',
    borderRadius: '4px 4px 0 0',
    border: '2px solid #34495E'
  },
  avatarShoes: {
    display: 'flex',
    gap: 8,
    marginTop: -2
  },
  shoe: {
    width: 26,
    height: 16,
    background: '#000',
    borderRadius: '0 0 8px 8px',
    border: '2px solid #333'
  },
  customizerPanel: {
    position: 'fixed',
    bottom: 20,
    right: 20,
    width: 350,
    background: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
    zIndex: 50
  },
  customizerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1565C0',
    margin: '0 0 16px 0',
    textAlign: 'center'
  },
  avatarSelector: {
    display: 'flex',
    gap: 12,
    justifyContent: 'center',
    marginBottom: 20
  },
  avatarOption: {
    width: 60,
    height: 60,
    borderRadius: '50%',
    background: '#F5F5F5',
    border: '3px solid #E0E0E0',
    fontSize: 32,
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  avatarOptionActive: {
    border: '3px solid #2196F3',
    background: '#E3F2FD'
  },
  customizationControls: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  },
  controlGroup: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  controlLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    minWidth: 100
  },
  controlButtons: {
    display: 'flex',
    gap: 12,
    alignItems: 'center'
  },
  arrowBtn: {
    width: 36,
    height: 36,
    borderRadius: '50%',
    background: '#2196F3',
    color: '#FFFFFF',
    border: 'none',
    fontSize: 18,
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  controlValue: {
    fontSize: 28,
    minWidth: 40,
    textAlign: 'center'
  },
  colorPreview: {
    width: 40,
    height: 40,
    borderRadius: '50%',
    border: '3px solid #333'
  },
  svgAvatarContainer: {
    position: 'relative',
    width: 180,
    height: 364,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  avatarLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'contain'
  },
  infoText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1565C0',
    textAlign: 'center',
    margin: '10px 0'
  },
  infoText2: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    margin: '10px 0',
    lineHeight: 1.5
  }
}
