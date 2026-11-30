// Netlify Functions import the shared data without Vite's environment.
export const imageUrl = (path: string) => `${import.meta.env?.BASE_URL ?? '/'}images/${path}`

// Every photograph on the site goes through this one map. The pictures are
// generated placeholders of fictional couples and places; swap each path for
// your own photography (same key) and every page picks it up.
export const IMAGES = {
  heroBride: imageUrl('hero-bride.webp'),
  yellowFlowers: imageUrl('yellow-flowers.webp'),
  flowersCircle: imageUrl('flowers-circle.webp'),
  bouquetHand: imageUrl('bouquet-hand.webp'),
  butterfly: imageUrl('butterfly.webp'),
  stylesBeach: imageUrl('styles-beach.webp'),
  wEmbrace: imageUrl('w-embrace.webp'),
  wWindow: imageUrl('w-window.webp'),
  wRedBouquet: imageUrl('w-red-bouquet.webp'),
  wKiss: imageUrl('w-kiss.webp'),
  wButtonhole: imageUrl('w-buttonhole.webp'),
  wHall: imageUrl('w-hall.webp'),
  wDance: imageUrl('w-dance.webp'),
  wVintage: imageUrl('w-vintage.webp'),
  wFriends: imageUrl('w-friends.webp'),
  vGarden: imageUrl('v-garden.webp'),
  vVineyard: imageUrl('v-vineyard.webp'),
  vCoast: imageUrl('v-coast.webp'),
  vLoft: imageUrl('v-loft.webp'),
  vBarn: imageUrl('v-barn.webp'),
  studioDesk: imageUrl('studio-desk.webp'),
  plannerPortrait: imageUrl('planner-portrait.webp'),
} as const

export type ImageKey = keyof typeof IMAGES
