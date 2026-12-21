import jowar from '../assets/super-jowar-atta.jpeg'
import ragi from '../assets/super-ragi-atta.jpeg'
import bajra from '../assets/super-peral-atta.jpeg'
import rice from '../assets/super-rice-atta.jpeg'
import pearlRice from '../assets/super-pearl-rice-flour.jpeg'
import cleanedJowar from '../assets/cleaned-white-jawar.jpeg'

export const PHOTOS = {
  jowar,
  ragi,
  bajra,
  rice,
  'pearl-rice': pearlRice,
  'cleaned-jowar': cleanedJowar,
}

export function photoFor(product) {
  if (!product) return null
  return PHOTOS[product.id] || PHOTOS[product.slug] || null
}
