import React, { useEffect, useRef } from 'react'
import Phaser from 'phaser'
import { WorldMapScene } from './WorldMapScene'

export const GameCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const gameRef = useRef<Phaser.Game>()

  useEffect(() => {
    if (!containerRef.current) return

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 1200,
      height: 600,
      backgroundColor: 0x87CEEB,
      parent: containerRef.current,
      physics: { default: 'arcade' },
      scene: [WorldMapScene],
      scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }
    }

    gameRef.current = new Phaser.Game(config)

    return () => {
      gameRef.current?.destroy(true)
    }
  }, [])

  return <div ref={containerRef} style={{ width: '100%', maxWidth: 1200, height: 600 }} />
}