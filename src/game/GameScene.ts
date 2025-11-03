import Phaser from 'phaser'

export class GameScene extends Phaser.Scene {
  constructor() { super('GameScene') }

  preload() {}

  create() {
    // Fondo suave
    this.add.rectangle(450, 260, 900, 520, 0xC8E6C9).setAlpha(0.6)
    this.add.text(40, 24, 'Demo cuerpo + puntos', { fontFamily: 'Arial', fontSize: '18px', color: '#2E7D32' })

    // Niño placeholder (simple figura)
    const boy = this.add.container(180, 320)
    const body = this.add.ellipse(0, 0, 90, 140, 0xffcc80).setStrokeStyle(3, 0x5d4037)
    const head = this.add.circle(0, -110, 36, 0xffe0b2).setStrokeStyle(3, 0x5d4037)
    boy.add([body, head])

    // Silueta (derecha) - usando Path para curvas suaves
    const centerX = 600
    const baseY = 120

    // Crear un path con curvas Bezier cuadráticas
    const path = this.add.path(centerX-80, 400)
    path.quadraticBezierTo(centerX-100, 250, centerX-30, 200)
    path.quadraticBezierTo(centerX-20, 160, centerX-10, 120)
    path.quadraticBezierTo(centerX, 60, centerX+10, 120)
    path.quadraticBezierTo(centerX+20, 160, centerX+30, 200)
    path.quadraticBezierTo(centerX+100, 250, centerX+80, 400)
    path.lineTo(centerX-80, 400)

    // Dibujar el path en un Graphics
    const silhouette = this.add.graphics()
    silhouette.lineStyle(3, 0x616161, 1)
    silhouette.fillStyle(0xeeeeee, 1)
    path.draw(silhouette)
    silhouette.fillPath()
    silhouette.strokePath()

    // Puntos Chakra (clickables)
    const zones = [
      { key: 'corona', y: baseY-40 },
      { key: 'tercer_ojo', y: baseY+20 },
      { key: 'garganta', y: baseY+80 },
      { key: 'corazon', y: baseY+140 },
      { key: 'plexo',   y: baseY+200 },
      { key: 'sacro',   y: baseY+260 },
      { key: 'raiz',    y: baseY+320 }
    ]

    zones.forEach((z, i) => {
      const outer = this.add.circle(centerX, z.y, 22, 0xffffff).setStrokeStyle(3, 0x9e9e9e)
      const inner = this.add.circle(centerX, z.y, 16, 0x90caf9)
      const btn = this.add.zone(centerX, z.y, 44, 44).setCircleDropZone(22).setInteractive({ useHandCursor: true })
      btn.on('pointerover', () => { inner.setScale(1.1) })
      btn.on('pointerout',  () => { inner.setScale(1.0) })
      btn.on('pointerdown', () => this.selectZone(z.key))
    })

    this.add.text(450, 480, 'Tocá un círculo para seleccionar', { fontFamily: 'Arial', fontSize: '16px', color: '#455A64' }).setOrigin(0.5)
  }

  selectZone(key: string) {
    // Feedback rápido
    const flash = this.add.rectangle(600, 260, 900, 520, 0xffffff, 0.2)
    this.tweens.add({ targets: flash, alpha: 0, duration: 250, onComplete: () => flash.destroy() })

    // Notificar a React
    window.dispatchEvent(new CustomEvent('chakra:select', { detail: { zone: key } }))
  }
}