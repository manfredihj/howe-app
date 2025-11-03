import Phaser from 'phaser'

interface Animal {
  sprite: Phaser.GameObjects.Sprite
  x: number
  y: number
  country: string
  name: string
}

export class WorldMapScene extends Phaser.Scene {
  private animals: Animal[] = []
  private clouds: Phaser.GameObjects.Image[] = []

  constructor() {
    super('WorldMapScene')
  }

  preload() {
    // Cargar imagen del mapa del mundo
    this.load.image('worldMap', '/assets/world-map.webp')
  }

  create() {
    const width = this.scale.width
    const height = this.scale.height

    // Fondo celeste
    this.add.rectangle(width / 2, height / 2, width, height, 0xE8F4F8)

    // Añadir imagen del mapa del mundo como fondo
    const mapImage = this.add.image(width / 2, height / 2, 'worldMap')
    // Escalar la imagen para que se ajuste al canvas
    const scaleX = width / mapImage.width
    const scaleY = height / mapImage.height
    const scale = Math.min(scaleX, scaleY) * 0.95
    mapImage.setScale(scale)

    // Añadir nubes animadas
    this.createClouds()

    // Crear animales en diferentes ubicaciones
    this.createAnimals()

    // Crear decoraciones (árboles, banderas, etc)
    this.createDecorations()

    // UI Elements
    this.createUI()

    // Animaciones
    this.startAnimations()
  }


  private createClouds() {
    const cloudPositions = [
      { x: 200, y: 50 },
      { x: 600, y: 80 },
      { x: 1000, y: 60 },
      { x: 400, y: 450 },
      { x: 800, y: 500 }
    ]

    cloudPositions.forEach((pos) => {
      const cloud = this.createCloud(pos.x, pos.y)
      this.clouds.push(cloud)
    })
  }

  private createCloud(x: number, y: number): Phaser.GameObjects.Image {
    const graphics = this.add.graphics()
    graphics.fillStyle(0xFFFFFF, 0.8)

    // Nube simple con círculos
    graphics.fillCircle(0, 0, 30)
    graphics.fillCircle(20, -10, 25)
    graphics.fillCircle(40, 0, 30)
    graphics.fillCircle(-15, 5, 20)

    graphics.generateTexture('cloud', 80, 50)
    graphics.destroy()

    const cloud = this.add.image(x, y, 'cloud')
    return cloud
  }

  private createAnimals() {
    // Posiciones ajustadas según la imagen del mapa (proporción aproximada)
    // Las coordenadas se ajustarán dinámicamente según el tamaño del canvas
    const width = this.scale.width
    const height = this.scale.height

    const animalData = [
      { x: width * 0.15, y: height * 0.20, country: 'Canadá', name: 'Oso', color: 0xD2691E, emoji: '🐻' },
      { x: width * 0.22, y: height * 0.38, country: 'USA', name: 'Castor', color: 0x8B4513, emoji: '🦫' },
      { x: width * 0.25, y: height * 0.68, country: 'Brasil', name: 'Mono', color: 0xD2691E, emoji: '🐒' },
      { x: width * 0.25, y: height * 0.82, country: 'Argentina', name: 'Tucán', color: 0xFFD700, emoji: '🦜' },
      { x: width * 0.45, y: height * 0.22, country: 'Reino Unido', name: 'León', color: 0xF4A460, emoji: '🦁' },
      { x: width * 0.48, y: height * 0.50, country: 'África', name: 'León', color: 0xDAA520, emoji: '🦁' },
      { x: width * 0.53, y: height * 0.72, country: 'Sudáfrica', name: 'Jirafa', color: 0xFFD700, emoji: '🦒' },
      { x: width * 0.70, y: height * 0.35, country: 'India', name: 'Elefante', color: 0x808080, emoji: '🐘' },
      { x: width * 0.75, y: height * 0.25, country: 'China', name: 'Panda', color: 0x000000, emoji: '🐼' },
      { x: width * 0.87, y: height * 0.30, country: 'Rusia', name: 'Oso', color: 0x8B4513, emoji: '🐻' },
      { x: width * 0.83, y: height * 0.40, country: 'Asia', name: 'Tigre', color: 0xFF6347, emoji: '🐯' },
      { x: width * 0.93, y: height * 0.78, country: 'Australia', name: 'Koala', color: 0x808080, emoji: '🐨' },
      { x: width * 0.08, y: height * 0.80, country: 'Océano', name: 'Ballena', color: 0x4682B4, emoji: '🐋' }
    ]

    animalData.forEach((data) => {
      const animal = this.createAnimal(data.x, data.y, data.color, data.name, data.country, data.emoji)
      this.animals.push(animal)
    })
  }

  private createAnimal(x: number, y: number, color: number, name: string, country: string, emoji: string): Animal {
    // Crear un círculo de fondo para el animal
    const bg = this.add.circle(x, y, 30, 0xFFFFFF, 1)
    bg.setStrokeStyle(3, color, 1)
    bg.setInteractive({ cursor: 'pointer' })

    // Usar emoji en lugar de gráfico generado
    const emojiText = this.add.text(x, y, emoji, {
      fontSize: '36px'
    })
    emojiText.setOrigin(0.5)

    // Evento de click en el fondo
    bg.on('pointerdown', () => {
      this.selectAnimal(country, name)
    })

    // Hover effect
    bg.on('pointerover', () => {
      this.tweens.add({
        targets: [bg, emojiText],
        scale: 1.15,
        duration: 200
      })
    })

    bg.on('pointerout', () => {
      this.tweens.add({
        targets: [bg, emojiText],
        scale: 1,
        duration: 200
      })
    })

    // Retornar usando el círculo como sprite
    return { sprite: bg as any, x, y, country, name }
  }

  private createDecorations() {
    // Solo crear el avión volando, ya que la imagen tiene sus propias decoraciones
    this.createPlane()
  }

  private createPlane() {
    const graphics = this.add.graphics()
    graphics.fillStyle(0xFFFFFF, 1)
    graphics.lineStyle(2, 0x666666, 1)

    // Cuerpo del avión
    graphics.fillEllipse(0, 0, 50, 20)
    // Alas
    graphics.fillRect(-15, -5, 30, 3)

    graphics.generateTexture('plane', 60, 30)
    graphics.destroy()

    const plane = this.add.image(-50, 100, 'plane')
    plane.setScale(0.6)

    // Volar a través de la pantalla
    this.tweens.add({
      targets: plane,
      x: this.scale.width + 50,
      duration: 15000,
      repeat: -1,
      ease: 'Linear'
    })
  }

  private createUI() {
    const width = this.scale.width
    const height = this.scale.height

    // Botón cerrar sesión (top right)
    const logoutBtn = this.add.rectangle(width - 80, 30, 120, 40, 0xFF4444, 1)
    logoutBtn.setStrokeStyle(2, 0xFFFFFF)
    logoutBtn.setInteractive({ cursor: 'pointer' })

    const logoutIcon = this.add.text(width - 100, 30, '🚪', { fontSize: '20px' })
    logoutIcon.setOrigin(0.5)

    const logoutText = this.add.text(width - 70, 30, 'Cerrar sesión', {
      fontFamily: 'Arial',
      fontSize: '12px',
      color: '#FFFFFF'
    })
    logoutText.setOrigin(0, 0.5)

    // País actual (bottom left)
    const countryBox = this.add.rectangle(120, height - 30, 200, 40, 0xFFD700, 1)
    countryBox.setStrokeStyle(2, 0xFFFFFF)

    const countryIcon = this.add.text(50, height - 30, '📍', { fontSize: '20px' })
    countryIcon.setOrigin(0.5)

    const countryText = this.add.text(80, height - 30, 'Ahora estás en el país Argentina', {
      fontFamily: 'Arial',
      fontSize: '12px',
      color: '#333333'
    })
    countryText.setOrigin(0, 0.5)

    // Botones de acción (bottom right)
    this.createActionButton(width - 200, height - 90, '🏠', 0xFFEB3B)
    this.createActionButton(width - 130, height - 90, '✏️', 0xFFEB3B)
    this.createActionButton(width - 60, height - 90, '➕', 0x4CAF50)

    // Instrucciones
    const instructionText = this.add.text(width / 2, height - 30,
      'Haz clic en un animal para explorar ese país', {
      fontFamily: 'Arial',
      fontSize: '14px',
      color: '#333333',
      backgroundColor: '#FFFFFF',
      padding: { x: 12, y: 8 }
    })
    instructionText.setOrigin(0.5)
  }

  private createActionButton(x: number, y: number, icon: string, color: number) {
    const button = this.add.circle(x, y, 25, color, 1)
    button.setStrokeStyle(3, 0xFFFFFF)
    button.setInteractive({ cursor: 'pointer' })

    const iconText = this.add.text(x, y, icon, {
      fontSize: '24px'
    })
    iconText.setOrigin(0.5)

    // Si es el botón de inicio (🏠), abrir el menú
    if (icon === '🏠') {
      button.on('pointerdown', () => {
        window.dispatchEvent(new CustomEvent('menu:open'))
      })
    }

    button.on('pointerover', () => {
      this.tweens.add({
        targets: [button, iconText],
        scale: 1.1,
        duration: 150
      })
    })

    button.on('pointerout', () => {
      this.tweens.add({
        targets: [button, iconText],
        scale: 1,
        duration: 150
      })
    })

    return button
  }

  private startAnimations() {
    // Animar nubes
    this.clouds.forEach((cloud, index) => {
      this.tweens.add({
        targets: cloud,
        x: cloud.x + 50,
        duration: 10000 + (index * 2000),
        repeat: -1,
        yoyo: true,
        ease: 'Sine.easeInOut'
      })
    })

    // Animación de los animales (pequeño rebote)
    this.animals.forEach((animal, index) => {
      this.tweens.add({
        targets: animal.sprite,
        y: animal.y - 5,
        duration: 1500 + (index * 300),
        repeat: -1,
        yoyo: true,
        ease: 'Sine.easeInOut'
      })
    })
  }

  private selectAnimal(country: string, name: string) {
    // Efecto visual de selección
    const flash = this.add.rectangle(
      this.scale.width / 2,
      this.scale.height / 2,
      this.scale.width,
      this.scale.height,
      0xFFFFFF,
      0.3
    )

    this.tweens.add({
      targets: flash,
      alpha: 0,
      duration: 300,
      onComplete: () => flash.destroy()
    })

    // Notificar a React
    window.dispatchEvent(new CustomEvent('country:select', {
      detail: { country, animal: name }
    }))
  }

  update() {
    // Lógica de actualización si es necesaria
  }
}
