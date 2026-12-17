export const PACKS = [1, 5, 10]

export const FAMILIES = [
  { id: 'all', label: 'All flours' },
  { id: 'wheat', label: 'Wheat' },
  { id: 'millets', label: 'Millets' },
  { id: 'gram', label: 'Gram' },
  { id: 'rice', label: 'Rice' },
]

export const CATALOGUE = [
  {
    id: 'wheat',
    slug: 'wheat',
    sort: 1,
    name: 'Wheat Flour',
    grain: 'Wheat',
    family: 'wheat',
    tagline: 'Soft rotis, warm from the stone.',
    description:
      'Whole wheat, ground on stone with the germ left in. The dough smells warm and nutty, and it rolls out soft for rotis, chapati and pooris.',
    pricePerKg: 72,
    stockKg: 180,
    protein: '12 g',
    fiber: '11 g',
    bestFor: ['Rotis', 'Chapati', 'Pooris'],
    color: '#E4C27A',
    featured: true,
    active: true,
  },
  {
    id: 'jowar',
    slug: 'jowar',
    sort: 2,
    name: 'Jowar Flour',
    grain: 'Jowar',
    family: 'millets',
    tagline: 'Earthy sorghum for bhakri and rotla.',
    description:
      'Sorghum with a clean, earthy sweetness. It likes a little hot water, then it holds for bhakri and rotla — or a blend with wheat for everyday rotis.',
    pricePerKg: 84,
    stockKg: 140,
    protein: '10 g',
    fiber: '9 g',
    bestFor: ['Bhakri', 'Rotla', 'Blended rotis'],
    color: '#D4894A',
    featured: true,
    active: true,
  },
  {
    id: 'ragi',
    slug: 'ragi',
    sort: 3,
    name: 'Ragi Flour',
    grain: 'Ragi',
    family: 'millets',
    tagline: 'Deep, cocoa-dark finger millet.',
    description:
      'Finger millet, deep and cocoa-dark. A naturally calcium-rich flour for porridge, soft dosas and laddus.',
    pricePerKg: 96,
    stockKg: 90,
    protein: '7 g',
    fiber: '12 g',
    bestFor: ['Porridge', 'Dosas', 'Laddus'],
    color: '#A85A4A',
    featured: true,
    active: true,
  },
  {
    id: 'bajra',
    slug: 'bajra',
    sort: 4,
    name: 'Bajra Flour',
    grain: 'Bajra',
    family: 'millets',
    tagline: 'Rustic pearl millet for winter rotis.',
    description:
      'Pearl millet, slightly coarse and deeply savoury. Winter rotis, thick bhakri, and porridge that actually keeps you full.',
    pricePerKg: 78,
    stockKg: 110,
    protein: '11 g',
    fiber: '11 g',
    bestFor: ['Winter rotis', 'Bhakri', 'Porridge'],
    color: '#C6A15A',
    featured: true,
    active: true,
  },
  {
    id: 'rice',
    slug: 'rice',
    sort: 5,
    name: 'Rice Flour',
    grain: 'Rice',
    family: 'rice',
    tagline: 'Fine and bright, for batter and crispness.',
    description:
      'A fine, bright flour milled for dosa, appam and light batters. Also the one we reach for when a coating should stay crisp.',
    pricePerKg: 64,
    stockKg: 160,
    protein: '6 g',
    fiber: '2 g',
    bestFor: ['Dosa', 'Appam', 'Crisp coatings'],
    color: '#F3EFE4',
    featured: false,
    active: true,
  },
  {
    id: 'besan',
    slug: 'besan',
    sort: 6,
    name: 'Besan',
    grain: 'Chana',
    family: 'gram',
    tagline: 'Sunlit chickpea, milled fine.',
    description:
      'Chana dal, ground fine and sun-coloured. Pakoras, ladoos, pitla and any batter that should taste like chickpea, not just flour.',
    pricePerKg: 110,
    stockKg: 75,
    protein: '22 g',
    fiber: '11 g',
    bestFor: ['Pakoras', 'Ladoos', 'Pitla'],
    color: '#E6C84A',
    featured: true,
    active: true,
  },
  {
    id: 'maida',
    slug: 'maida',
    sort: 7,
    name: 'Maida',
    grain: 'Refined wheat',
    family: 'wheat',
    tagline: 'Silky wheat for festive cooking.',
    description:
      'Refined wheat, silky and even, milled for festive cooking — naan, samosas, cakes and short pastry. Packed fresh at the mill, with nothing mixed in.',
    pricePerKg: 58,
    stockKg: 200,
    protein: '10 g',
    fiber: 'Under 1 g',
    bestFor: ['Naan', 'Samosas', 'Cakes'],
    color: '#F7F4EE',
    featured: false,
    active: true,
  },
  {
    id: 'multigrain',
    slug: 'multigrain',
    sort: 8,
    name: 'Multigrain Flour',
    grain: 'Four grains',
    family: 'millets',
    tagline: 'Wheat, jowar, ragi and bajra as one.',
    description:
      'Wheat, jowar, ragi and bajra ground together in one pass. A single flour for rotis when you want more than one grain in the dough.',
    pricePerKg: 120,
    stockKg: 60,
    protein: '11 g',
    fiber: '10 g',
    bestFor: ['Everyday rotis', 'Paratha', 'Porridge'],
    color: '#C9844A',
    featured: true,
    active: true,
  },
]

export function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
}

export function cloneCatalogue() {
  return CATALOGUE.map((product) => ({ ...product, bestFor: [...product.bestFor] }))
}

export function byShelf(a, b) {
  return (a.sort || 99) - (b.sort || 99) || String(a.name).localeCompare(String(b.name))
}

export function linePrice(product, packKg) {
  const kg = Number(packKg) || 1
  const rate = kg >= 10 ? 0.9 : kg >= 5 ? 0.94 : 1
  return Math.round(Number(product.pricePerKg) * kg * rate)
}

export function packNote(packKg) {
  if (packKg >= 10) return '10% less'
  if (packKg >= 5) return '6% less'
  return 'Mill pack'
}

export function normalizeProduct(input, keepId) {
  const name = String(input.name || '').trim()
  const slug = slugify(input.slug || name)
  const id = keepId || slug
  if (!name || !id) throw new Error('Give the flour a name.')
  const pricePerKg = Math.round(Number(input.pricePerKg) || 0)
  if (pricePerKg <= 0) throw new Error('Set a price per kilogram.')
  const bestFor = Array.isArray(input.bestFor)
    ? input.bestFor.map((item) => String(item).trim()).filter(Boolean)
    : String(input.bestFor || '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
  return {
    id,
    slug: slug || id,
    sort: Number(input.sort) || 99,
    name,
    grain: String(input.grain || name).trim(),
    family: input.family || 'millets',
    tagline: String(input.tagline || '').trim(),
    description: String(input.description || '').trim(),
    pricePerKg,
    stockKg: Math.max(0, Math.round(Number(input.stockKg) || 0)),
    protein: String(input.protein || '').trim(),
    fiber: String(input.fiber || '').trim(),
    bestFor,
    color: input.color || '#E4C27A',
    featured: Boolean(input.featured),
    active: input.active !== false,
    updatedAt: Date.now(),
  }
}

export function asProduct(data, id) {
  return {
    bestFor: [],
    featured: false,
    active: true,
    family: 'millets',
    color: '#E4C27A',
    pricePerKg: 0,
    stockKg: 0,
    sort: 99,
    grain: '',
    tagline: '',
    description: '',
    protein: '',
    fiber: '',
    ...data,
    id: data.id || id,
    slug: data.slug || data.id || id,
  }
}
