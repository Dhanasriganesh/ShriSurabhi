export const PACKS = [1, 5, 10]

export const FAMILIES = [
  { id: 'all', label: 'All products', labelKn: 'ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು' },
  { id: 'wheat', label: 'Wheat', labelKn: 'ಗೋಧಿ' },
  { id: 'millets', label: 'Millets', labelKn: 'ಸಿರಿಧಾನ್ಯ' },
  { id: 'gram', label: 'Gram', labelKn: 'ಕಡಲೆ' },
  { id: 'rice', label: 'Rice', labelKn: 'ಅಕ್ಕಿ' },
]

const OLD_NAMES = {
  jowar: 'Jowar Flour',
  ragi: 'Ragi Flour',
  bajra: 'Bajra Flour',
  rice: 'Rice Flour',
}

export const CATALOGUE = [
  {
    id: 'wheat',
    slug: 'wheat',
    sort: 1,
    name: 'Wheat Flour',
    nameKn: 'ಗೋಧಿ ಹಿಟ್ಟು',
    grain: 'Wheat',
    grainKn: 'ಗೋಧಿ',
    family: 'wheat',
    tagline: 'Soft rotis, warm from the stone.',
    taglineKn: 'ಕಲ್ಲಿನಿಂದ ಬಿಸಿಯಾದ ಮೃದು ರೊಟ್ಟಿ.',
    description:
      'Whole wheat, ground on stone with the germ left in. The dough smells warm and nutty, and it rolls out soft for rotis, chapati and pooris.',
    descriptionKn:
      'ಪೂರ್ಣ ಗೋಧಿಯನ್ನು ಮೊಳಕೆ ಉಳಿಸಿ ಕಲ್ಲಿನ ಮೇಲೆ ಬೀಸಲಾಗಿದೆ. ಹಿಟ್ಟು ಬೆಚ್ಚಗೆ, ಸುವಾಸನೆಯಿಂದ ಇರುತ್ತದೆ. ರೊಟ್ಟಿ, ಚಪಾತಿ ಮತ್ತು ಪೂರಿಗೆ ಮೃದುವಾಗಿ ಹೊರಳುತ್ತದೆ.',
    pricePerKg: 72,
    stockKg: 180,
    protein: '12 g',
    fiber: '11 g',
    bestFor: ['Rotis', 'Chapati', 'Pooris'],
    bestForKn: ['ರೊಟ್ಟಿ', 'ಚಪಾತಿ', 'ಪೂರಿ'],
    color: '#E4C27A',
    featured: true,
    active: true,
  },
  {
    id: 'jowar',
    slug: 'jowar',
    sort: 2,
    name: 'Super Jowar Atta',
    nameKn: 'ಸೂಪರ್ ಜೋಳದ ಹಿಟ್ಟು',
    grain: 'Jowar',
    grainKn: 'ಜೋಳ',
    family: 'millets',
    tagline: 'Earthy sorghum for bhakri and rotla.',
    taglineKn: 'ಭಕ್ರಿ ಮತ್ತು ರೊಟ್ಟಿಗೆ ನೈಸರ್ಗಿಕ ಜೋಳದ ಹಿಟ್ಟು.',
    description:
      'Sorghum with a clean, earthy sweetness. It likes a little hot water, then it holds for bhakri and rotla — or a blend with wheat for everyday rotis.',
    descriptionKn:
      'ಸ್ವಚ್ಛ, ನೈಸರ್ಗಿಕ ಸಿಹಿಯುಳ್ಳ ಜೋಳ. ಸ್ವಲ್ಪ ಬಿಸಿ ನೀರು ಬೇಕು, ನಂತರ ಭಕ್ರಿ ಮತ್ತು ರೊಟ್ಲಾಗೆ ಹಿಡಿಯುತ್ತದೆ. ದೈನಂದಿನ ರೊಟ್ಟಿಗೆ ಗೋಧಿಯೊಂದಿಗೆ ಬೆರೆಸಬಹುದು.',
    pricePerKg: 84,
    stockKg: 140,
    protein: '10 g',
    fiber: '9 g',
    bestFor: ['Bhakri', 'Rotla', 'Blended rotis'],
    bestForKn: ['ಭಕ್ರಿ', 'ರೊಟ್ಲಾ', 'ಮಿಶ್ರ ರೊಟ್ಟಿ'],
    color: '#D4894A',
    featured: true,
    active: true,
  },
  {
    id: 'ragi',
    slug: 'ragi',
    sort: 3,
    name: 'Super Ragi Atta',
    nameKn: 'ಸೂಪರ್ ರಾಗಿ ಹಿಟ್ಟು',
    grain: 'Ragi',
    grainKn: 'ರಾಗಿ',
    family: 'millets',
    tagline: 'Deep, cocoa-dark finger millet.',
    taglineKn: 'ಗಾಢ, ಕೋಕೋ ಬಣ್ಣದ ರಾಗಿ ಹಿಟ್ಟು.',
    description:
      'Finger millet, deep and cocoa-dark. A naturally calcium-rich flour for porridge, soft dosas and laddus.',
    descriptionKn:
      'ಗಾಢ ಬಣ್ಣದ ರಾಗಿ. ಸಹಜವಾಗಿ ಕ್ಯಾಲ್ಸಿಯಂ ಸಮೃದ್ಧ ಹಿಟ್ಟು. ಗಂಜಿ, ಮೃದು ದೋಸೆ ಮತ್ತು ಲಡ್ಡುಗಳಿಗೆ.',
    pricePerKg: 96,
    stockKg: 90,
    protein: '7 g',
    fiber: '12 g',
    bestFor: ['Porridge', 'Dosas', 'Laddus'],
    bestForKn: ['ಗಂಜಿ', 'ದೋಸೆ', 'ಲಡ್ಡು'],
    color: '#A85A4A',
    featured: true,
    active: true,
  },
  {
    id: 'bajra',
    slug: 'bajra',
    sort: 4,
    name: 'Super Pearl Millet Flour',
    nameKn: 'ಸೂಪರ್ ಸಜ್ಜೆ ಹಿಟ್ಟು',
    grain: 'Bajra',
    grainKn: 'ಸಜ್ಜೆ',
    family: 'millets',
    tagline: 'Rustic pearl millet for winter rotis.',
    taglineKn: 'ಚಳಿಗಾಲದ ರೊಟ್ಟಿಗೆ ಸಜ್ಜೆ ಹಿಟ್ಟು.',
    description:
      'Pearl millet, slightly coarse and deeply savoury. Winter rotis, thick bhakri, and porridge that actually keeps you full.',
    descriptionKn:
      'ಸ್ವಲ್ಪ ಒರಟಾದ, ರುಚಿಕರ ಸಜ್ಜೆ. ಚಳಿಗಾಲದ ರೊಟ್ಟಿ, ದಪ್ಪ ಭಕ್ರಿ ಮತ್ತು ಹೊಟ್ಟೆ ತುಂಬುವ ಗಂಜಿಗೆ.',
    pricePerKg: 78,
    stockKg: 110,
    protein: '11 g',
    fiber: '11 g',
    bestFor: ['Winter rotis', 'Bhakri', 'Porridge'],
    bestForKn: ['ಚಳಿಗಾಲದ ರೊಟ್ಟಿ', 'ಭಕ್ರಿ', 'ಗಂಜಿ'],
    color: '#C6A15A',
    featured: true,
    active: true,
  },
  {
    id: 'rice',
    slug: 'rice',
    sort: 5,
    name: 'Super Rice Atta',
    nameKn: 'ಸೂಪರ್ ಅಕ್ಕಿ ಹಿಟ್ಟು',
    grain: 'Rice',
    grainKn: 'ಅಕ್ಕಿ',
    family: 'rice',
    tagline: 'Fine and bright, for batter and crispness.',
    taglineKn: 'ಹಿಟ್ಟಿನ ಮತ್ತು ಗರಿಗರಿ ತಿಂಡಿಗೆ ನುಣುಪಾದ ಅಕ್ಕಿ ಹಿಟ್ಟು.',
    description:
      'A fine, bright flour milled for dosa, appam and light batters. Also the one we reach for when a coating should stay crisp.',
    descriptionKn:
      'ದೋಸೆ, ಆಪ್ಪಂ ಮತ್ತು ಹಗುರ ಹಿಟ್ಟಿಗೆ ನುಣುಪಾದ, ಬಿಳಿ ಅಕ್ಕಿ ಹಿಟ್ಟು. ಲೇಪನ ಗರಿಗರಿಯಾಗಿ ಉಳಿಯಬೇಕಾದಾಗಲೂ ಇದನ್ನೇ ಬಳಸುತ್ತೇವೆ.',
    pricePerKg: 64,
    stockKg: 160,
    protein: '6 g',
    fiber: '2 g',
    bestFor: ['Dosa', 'Appam', 'Crisp coatings'],
    bestForKn: ['ದೋಸೆ', 'ಆಪ್ಪಂ', 'ಗರಿಗರಿ ಲೇಪನ'],
    color: '#F3EFE4',
    featured: false,
    active: true,
  },
  {
    id: 'pearl-rice',
    slug: 'pearl-rice',
    sort: 6,
    name: 'Super Pearl Rice Flour',
    nameKn: 'ಸೂಪರ್ ಅಕ್ಕಿ ಹಿಟ್ಟು',
    grain: 'Pearl rice',
    grainKn: 'ಅಕ್ಕಿ',
    family: 'rice',
    tagline: 'Fine rice flour for dosa, sweets and savoury batters.',
    taglineKn: 'ದೋಸೆ, ಸಿಹಿ ಮತ್ತು ಖಾರದ ಹಿಟ್ಟಿಗೆ ನುಣುಪಾದ ಅಕ್ಕಿ ಹಿಟ್ಟು.',
    description:
      'Pearl rice flour, milled fine for dosa, sweets and savoury batters. Packed at the mill in the yellow sack.',
    descriptionKn:
      'ದೋಸೆ, ಸಿಹಿ ಮತ್ತು ಖಾರದ ಹಿಟ್ಟಿಗೆ ನುಣುಪಾಗಿ ಬೀಸಿದ ಅಕ್ಕಿ ಹಿಟ್ಟು. ಗಿರಣಿಯಲ್ಲೇ ಹಳದಿ ಚೀಲದಲ್ಲಿ ಪ್ಯಾಕ್ ಮಾಡಲಾಗಿದೆ.',
    pricePerKg: 68,
    stockKg: 120,
    protein: '6 g',
    fiber: '2 g',
    bestFor: ['Dosa', 'Sweets', 'Savoury batters'],
    bestForKn: ['ದೋಸೆ', 'ಸಿಹಿ', 'ಖಾರದ ಹಿಟ್ಟು'],
    color: '#F7F1C8',
    featured: true,
    active: true,
  },
  {
    id: 'cleaned-jowar',
    slug: 'cleaned-jowar',
    sort: 7,
    name: 'Cleaned White Jawar',
    nameKn: 'ಸ್ವಚ್ಛಗೊಳಿಸಿದ ಬಿಳಿ ಜೋಳ',
    grain: 'White jowar',
    grainKn: 'ಬಿಳಿ ಜೋಳ',
    family: 'millets',
    tagline: 'Whole white jowar, cleaned and packed.',
    taglineKn: 'ಸ್ವಚ್ಛಗೊಳಿಸಿ ಪ್ಯಾಕ್ ಮಾಡಿದ ಬಿಳಿ ಜೋಳ.',
    description:
      'Cleaned white jowar grain, packed whole. Keep it for the kitchen, or bring it to the mill to be ground.',
    descriptionKn:
      'ಸ್ವಚ್ಛಗೊಳಿಸಿದ ಬಿಳಿ ಜೋಳದ ಧಾನ್ಯ. ಅಡುಗೆಮನೆಗೆ ಇಟ್ಟುಕೊಳ್ಳಬಹುದು, ಅಥವಾ ಬೀಸಲು ಗಿರಣಿಗೆ ತರಬಹುದು.',
    pricePerKg: 56,
    stockKg: 150,
    protein: '10 g',
    fiber: '9 g',
    bestFor: ['Whole grain', 'Home milling', 'Porridge'],
    bestForKn: ['ಪೂರ್ಣ ಧಾನ್ಯ', 'ಮನೆಯಲ್ಲಿ ಬೀಸುವುದು', 'ಗಂಜಿ'],
    color: '#E8D7A8',
    featured: false,
    active: true,
  },
  {
    id: 'besan',
    slug: 'besan',
    sort: 8,
    name: 'Besan',
    nameKn: 'ಕಡಲೆ ಹಿಟ್ಟು',
    grain: 'Chana',
    grainKn: 'ಕಡಲೆ',
    family: 'gram',
    tagline: 'Sunlit chickpea, milled fine.',
    taglineKn: 'ನುಣುಪಾಗಿ ಬೀಸಿದ ಕಡಲೆ ಹಿಟ್ಟು.',
    description:
      'Chana dal, ground fine and sun-coloured. Pakoras, ladoos, pitla and any batter that should taste like chickpea, not just flour.',
    descriptionKn:
      'ನುಣುಪಾಗಿ ಬೀಸಿದ, ಬಿಸಿಲ ಬಣ್ಣದ ಕಡಲೆ ಬೇಳೆ. ಪಕೋಡ, ಲಡ್ಡು, ಪಿಟ್ಲಾ ಮತ್ತು ಕಡಲೆಯ ರುಚಿ ಬೇಕಾದ ಯಾವುದೇ ಹಿಟ್ಟಿಗೆ.',
    pricePerKg: 110,
    stockKg: 75,
    protein: '22 g',
    fiber: '11 g',
    bestFor: ['Pakoras', 'Ladoos', 'Pitla'],
    bestForKn: ['ಪಕೋಡ', 'ಲಡ್ಡು', 'ಪಿಟ್ಲಾ'],
    color: '#E6C84A',
    featured: true,
    active: true,
  },
  {
    id: 'maida',
    slug: 'maida',
    sort: 9,
    name: 'Maida',
    nameKn: 'ಮೈದಾ',
    grain: 'Refined wheat',
    grainKn: 'ಶುದ್ಧ ಗೋಧಿ',
    family: 'wheat',
    tagline: 'Silky wheat for festive cooking.',
    taglineKn: 'ಹಬ್ಬದ ಅಡುಗೆಗೆ ರೇಷ್ಮೆಯಂತಹ ಗೋಧಿ.',
    description:
      'Refined wheat, silky and even, milled for festive cooking — naan, samosas, cakes and short pastry. Packed fresh at the mill, with nothing mixed in.',
    descriptionKn:
      'ಹಬ್ಬದ ಅಡುಗೆಗೆ ರೇಷ್ಮೆಯಂತಹ, ಸಮನಾದ ಶುದ್ಧ ಗೋಧಿ — ನಾನ್, ಸಮೋಸ, ಕೇಕ್ ಮತ್ತು ಪೇಸ್ಟ್ರಿ. ಗಿರಣಿಯಲ್ಲಿ ತಾಜಾ ಪ್ಯಾಕ್, ಏನೂ ಬೆರೆಸಿಲ್ಲ.',
    pricePerKg: 58,
    stockKg: 200,
    protein: '10 g',
    fiber: 'Under 1 g',
    bestFor: ['Naan', 'Samosas', 'Cakes'],
    bestForKn: ['ನಾನ್', 'ಸಮೋಸ', 'ಕೇಕ್'],
    color: '#F7F4EE',
    featured: false,
    active: true,
  },
  {
    id: 'multigrain',
    slug: 'multigrain',
    sort: 10,
    name: 'Multigrain Flour',
    nameKn: 'ಮಿಶ್ರಧಾನ್ಯ ಹಿಟ್ಟು',
    grain: 'Four grains',
    grainKn: 'ನಾಲ್ಕು ಧಾನ್ಯಗಳು',
    family: 'millets',
    tagline: 'Wheat, jowar, ragi and bajra as one.',
    taglineKn: 'ಗೋಧಿ, ಜೋಳ, ರಾಗಿ ಮತ್ತು ಸಜ್ಜೆ ಒಂದೇ ಹಿಟ್ಟಿನಲ್ಲಿ.',
    description:
      'Wheat, jowar, ragi and bajra ground together in one pass. A single flour for rotis when you want more than one grain in the dough.',
    descriptionKn:
      'ಗೋಧಿ, ಜೋಳ, ರಾಗಿ ಮತ್ತು ಸಜ್ಜೆಯನ್ನು ಒಟ್ಟಿಗೆ ಬೀಸಲಾಗಿದೆ. ಹಿಟ್ಟಿನಲ್ಲಿ ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಧಾನ್ಯ ಬೇಕಾದಾಗ ರೊಟ್ಟಿಗೆ ಒಂದೇ ಹಿಟ್ಟು.',
    pricePerKg: 120,
    stockKg: 60,
    protein: '11 g',
    fiber: '10 g',
    bestFor: ['Everyday rotis', 'Paratha', 'Porridge'],
    bestForKn: ['ದೈನಂದಿನ ರೊಟ್ಟಿ', 'ಪರೋಟ', 'ಗಂಜಿ'],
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
  return CATALOGUE.map((product) => ({
    ...product,
    bestFor: [...product.bestFor],
    bestForKn: [...(product.bestForKn || [])],
  }))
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

export function packNoteKn(packKg) {
  if (packKg >= 10) return '10% ಕಡಿಮೆ'
  if (packKg >= 5) return '6% ಕಡಿಮೆ'
  return 'ಗಿರಣಿ ಪ್ಯಾಕ್'
}

function listField(value) {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean)
  return String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

export function normalizeProduct(input, keepId) {
  const name = String(input.name || '').trim()
  const slug = slugify(input.slug || name)
  const id = keepId || slug
  if (!name || !id) throw new Error('Give the product a name. / ಉತ್ಪನ್ನಕ್ಕೆ ಹೆಸರು ಕೊಡಿ.')
  const pricePerKg = Math.round(Number(input.pricePerKg) || 0)
  if (pricePerKg <= 0) throw new Error('Set a price per kilogram. / ಪ್ರತಿ ಕೆಜಿಗೆ ಬೆಲೆ ಹಾಕಿ.')
  return {
    id,
    slug: slug || id,
    sort: Number(input.sort) || 99,
    name,
    nameKn: String(input.nameKn || '').trim(),
    grain: String(input.grain || name).trim(),
    grainKn: String(input.grainKn || '').trim(),
    family: input.family || 'millets',
    tagline: String(input.tagline || '').trim(),
    taglineKn: String(input.taglineKn || '').trim(),
    description: String(input.description || '').trim(),
    descriptionKn: String(input.descriptionKn || '').trim(),
    pricePerKg,
    stockKg: Math.max(0, Math.round(Number(input.stockKg) || 0)),
    protein: String(input.protein || '').trim(),
    fiber: String(input.fiber || '').trim(),
    bestFor: listField(input.bestFor),
    bestForKn: listField(input.bestForKn),
    color: input.color || '#E4C27A',
    featured: Boolean(input.featured),
    active: input.active !== false,
    updatedAt: Date.now(),
  }
}

export function asProduct(data, id) {
  return {
    bestFor: [],
    bestForKn: [],
    featured: false,
    active: true,
    family: 'millets',
    color: '#E4C27A',
    pricePerKg: 0,
    stockKg: 0,
    sort: 99,
    grain: '',
    grainKn: '',
    nameKn: '',
    tagline: '',
    taglineKn: '',
    description: '',
    descriptionKn: '',
    protein: '',
    fiber: '',
    ...data,
    id: data.id || id,
    slug: data.slug || data.id || id,
  }
}

export function enrichCatalogue(list) {
  const defaults = cloneCatalogue()
  const byDefault = new Map(defaults.map((item) => [item.id, item]))
  const source = Array.isArray(list) && list.length ? list : defaults
  const ids = new Set(source.map((item) => item.id))
  const starter = ['wheat', 'jowar', 'ragi', 'bajra', 'rice', 'besan', 'maida', 'multigrain']
  const looksStarter = starter.every((id) => ids.has(id))
  const next = source.map((item) => {
    const base = byDefault.get(item.id)
    if (!base) return item
    const renamed = OLD_NAMES[item.id] && item.name === OLD_NAMES[item.id]
    return {
      ...base,
      ...item,
      name: renamed ? base.name : item.name,
      nameKn: item.nameKn || base.nameKn,
      grainKn: item.grainKn || base.grainKn,
      tagline: renamed ? base.tagline : (item.tagline || base.tagline),
      taglineKn: item.taglineKn || base.taglineKn,
      description: renamed ? base.description : (item.description || base.description),
      descriptionKn: item.descriptionKn || base.descriptionKn,
      bestForKn: item.bestForKn?.length ? item.bestForKn : base.bestForKn,
    }
  })
  if (looksStarter) {
    defaults.forEach((item) => {
      if (!ids.has(item.id)) next.push(item)
    })
  }
  return next.sort(byShelf)
}
