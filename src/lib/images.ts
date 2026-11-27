// Every photograph on the site goes through this one map. The pictures are
// generated placeholders of fictional couples and places; swap each path for
// your own photography (same key) and every page picks it up.
export const IMAGES = {
  heroBride: `${import.meta.env.BASE_URL}images/hero-bride.webp`,
  yellowFlowers: `${import.meta.env.BASE_URL}images/yellow-flowers.webp`,
  flowersCircle: `${import.meta.env.BASE_URL}images/flowers-circle.webp`,
  bouquetHand: `${import.meta.env.BASE_URL}images/bouquet-hand.webp`,
  butterfly: `${import.meta.env.BASE_URL}images/butterfly.webp`,
  stylesBeach: `${import.meta.env.BASE_URL}images/styles-beach.webp`,
  wEmbrace: `${import.meta.env.BASE_URL}images/w-embrace.webp`,
  wWindow: `${import.meta.env.BASE_URL}images/w-window.webp`,
  wRedBouquet: `${import.meta.env.BASE_URL}images/w-red-bouquet.webp`,
  wKiss: `${import.meta.env.BASE_URL}images/w-kiss.webp`,
  wButtonhole: `${import.meta.env.BASE_URL}images/w-buttonhole.webp`,
  wHall: `${import.meta.env.BASE_URL}images/w-hall.webp`,
  wDance: `${import.meta.env.BASE_URL}images/w-dance.webp`,
  wVintage: `${import.meta.env.BASE_URL}images/w-vintage.webp`,
  wFriends: `${import.meta.env.BASE_URL}images/w-friends.webp`,
  vGarden: `${import.meta.env.BASE_URL}images/v-garden.webp`,
  vVineyard: `${import.meta.env.BASE_URL}images/v-vineyard.webp`,
  vCoast: `${import.meta.env.BASE_URL}images/v-coast.webp`,
  vLoft: `${import.meta.env.BASE_URL}images/v-loft.webp`,
  vBarn: `${import.meta.env.BASE_URL}images/v-barn.webp`,
  studioDesk: `${import.meta.env.BASE_URL}images/studio-desk.webp`,
  plannerPortrait: `${import.meta.env.BASE_URL}images/planner-portrait.webp`,
} as const

export type ImageKey = keyof typeof IMAGES
