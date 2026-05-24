import type { ImageSource } from 'expo-image';

export type ImageSize = 'thumb' | 'detail';

export const PRODUCT_IMAGES_THUMB = {
  matcha: require('../assets/images/thumbs/matcha.jpg'),
  berry: require('../assets/images/thumbs/berry.jpg'),
  vanilla: require('../assets/images/thumbs/vanilla.jpg'),
  chocolate: require('../assets/images/thumbs/chocolate.jpg'),
  avocado: require('../assets/images/thumbs/avocado.jpg'),
  coconut: require('../assets/images/thumbs/coconut.jpg'),
  mango: require('../assets/images/thumbs/mango.jpg'),
  peanut: require('../assets/images/thumbs/peanut.jpg'),
  pistachio: require('../assets/images/thumbs/pistachio.jpg'),
  blue: require('../assets/images/thumbs/blue.jpg'),
  almond: require('../assets/images/thumbs/almond.jpg'),
  strawberry: require('../assets/images/thumbs/strawberry.jpg'),
} as const;

export const PRODUCT_IMAGES_DETAIL = {
  matcha: require('../assets/images/detail/matcha.jpg'),
  berry: require('../assets/images/detail/berry.jpg'),
  vanilla: require('../assets/images/detail/vanilla.jpg'),
  chocolate: require('../assets/images/detail/chocolate.jpg'),
  avocado: require('../assets/images/detail/avocado.jpg'),
  coconut: require('../assets/images/detail/coconut.jpg'),
  mango: require('../assets/images/detail/mango.jpg'),
  peanut: require('../assets/images/detail/peanut.jpg'),
  pistachio: require('../assets/images/detail/pistachio.jpg'),
  blue: require('../assets/images/detail/blue.jpg'),
  almond: require('../assets/images/detail/almond.jpg'),
  strawberry: require('../assets/images/detail/strawberry.jpg'),
} as const;

export type ProductImageKey = keyof typeof PRODUCT_IMAGES_THUMB;

export const PRODUCT_IMAGE_KEY_BY_NAME: Record<string, ProductImageKey> = {
  'Matcha Dream': 'matcha',
  'Berry Bliss': 'berry',
  'Keto Vanilla': 'vanilla',
  'Protein Choco': 'chocolate',
  'Avocado Lime': 'avocado',
  'Coconut Keto': 'coconut',
  'Mango Zero': 'mango',
  'Peanut Power': 'peanut',
  'Pistachio Green': 'pistachio',
  'Blue Spirulina': 'blue',
  'Almond Crunch': 'almond',
  'Strawberry Fit': 'strawberry',
};

export const HERO_IMAGE = require('../assets/images/hero-opt.jpg');

export function isProductImageKey(value: string): value is ProductImageKey {
  return value in PRODUCT_IMAGES_THUMB;
}

export function resolveProductImage(
  imagen: string,
  size: ImageSize = 'thumb',
): ImageSource {
  const key: ProductImageKey = isProductImageKey(imagen) ? imagen : 'matcha';
  return size === 'detail'
    ? PRODUCT_IMAGES_DETAIL[key]
    : PRODUCT_IMAGES_THUMB[key];
}
