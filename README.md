# Kid Game Starter (React + Vite + TypeScript + Phaser)

Un punto de partida liviano para un juego 2D educativo estilo "avatar + cuerpo con hotspots".

## Requisitos
- Node 18+ (recomendado 20)
- pnpm (o npm/yarn)

## Uso
```bash
pnpm install
pnpm dev
# abrir http://localhost:5173
```

## Build
```bash
pnpm build
pnpm preview
```

## Estructura
- `src/game/GameCanvas.tsx`: integra Phaser dentro de React
- `src/game/GameScene.ts`: escena con silueta y puntos clickables
- `src/App.tsx`: UI y estado simple para mostrar la selección

## Próximos pasos
- Reemplazar los placeholders por sprites/ilustraciones reales
- Agregar audio con Howler
- Guardar progreso en IndexedDB o Supabase
- Internacionalización con i18next
- PWA para modo offline