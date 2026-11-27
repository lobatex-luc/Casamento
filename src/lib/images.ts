// Every photograph on the site goes through this one map. The pictures are
// generated placeholders of fictional couples and places; swap each path for
// your own photography (same key) and every page picks it up.
export const IMAGES = {
  heroBride: '/images/hero-bride.webp',
  yellowFlowers: '/images/yellow-flowers.webp',
  flowersCircle: '/images/flowers-circle.webp',
  bouquetHand: '/images/bouquet-hand.webp',
  butterfly: '/images/butterfly.webp',
  stylesBeach: '/images/styles-beach.webp',
  wEmbrace: '/images/w-embrace.webp',
  wWindow: '/images/w-window.webp',
  wRedBouquet: '/images/w-red-bouquet.webp',
  wKiss: '/images/w-kiss.webp',
  wButtonhole: '/images/w-buttonhole.webp',
  wHall: '/images/w-hall.webp',
  wDance: '/images/w-dance.webp',
  wVintage: '/images/w-vintage.webp',
  wFriends: '/images/w-friends.webp',
  vGarden: '/images/v-garden.webp',
  vVineyard: '/images/v-vineyard.webp',
  vCoast: '/images/v-coast.webp',
  vLoft: '/images/v-loft.webp',
  vBarn: '/images/v-barn.webp',
  studioDesk: '/images/studio-desk.webp',
  plannerPortrait: '/images/planner-portrait.webp',
} as const

export type ImageKey = keyof typeof IMAGES
