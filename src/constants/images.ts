/** Pexels CDN — URLs estables para Expo Go (Unsplash devolvía 404 en varios IDs) */
function pexels(id: number, width = 600): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}&h=${width}&fit=crop`;
}

export const PRODUCT_IMAGES = {
  matcha: pexels(1362534),
  berry: pexels(2480462),
  vanilla: pexels(1363109),
  chocolate: pexels(5690763),
  avocado: pexels(3026808),
  coconut: pexels(7263801),
  mango: pexels(1775043),
  peanut: pexels(1435735),
  pistachio: pexels(3616956),
  blue: pexels(3237724),
  almond: pexels(4198375),
  strawberry: pexels(2097090),
} as const;

export const HERO_IMAGE = pexels(1352278, 1200);
