// Product catalogue. Add, remove or edit products here.
// price: replace the '[price]' placeholders with numbers, e.g. price: 1499
// image: put photos in /public/products/ (webp, portrait, ideally 600x800 or larger)

export const CATEGORIES = [
  {
    id: 'kurtis',
    label: 'Kurtis',
    tagline: 'Everyday favourites',
    description: 'Easy, breathable kurtis that pair with jeans, pants or palazzos.',
    image: '/images/detail-megh.webp',
  },
  {
    id: 'kurti-with-dupatta',
    label: 'Kurti with Dupatta',
    tagline: 'Festive & family days',
    description: 'Kurtis with a matching dupatta, ready for pujas, lunches and get-togethers.',
    image: '/images/category-dupatta.webp',
  },
  {
    id: 'co-ord-sets',
    label: 'Co-ord Sets',
    tagline: 'Matching, effortless',
    description: 'A matching top and pants. One decision, and you are dressed.',
    image: '/images/detail-chandani.webp',
  },
];

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);

export const products = [
  {
    id: 1,
    name: 'Chandani',
    slug: 'chandani',
    category: 'co-ord-sets',
    price: '[price]',
    colour: 'White',
    description:
      'Crisp white cotton with hand-painted yellow blooms. Fresh enough for brunch, polished enough for work.',
    image: '/products/chandani.webp',
    isFeatured: true,
    isNew: true,
    addedOn: '2026-11-20',
  },
  {
    id: 2,
    name: 'Warli',
    slug: 'warli',
    category: 'co-ord-sets',
    price: '[price]',
    colour: 'Navy',
    description:
      'Navy cotton kurta and palazzo with white Warli figures, suns and motifs. A conversation starter.',
    image: '/products/warli.webp',
    isFeatured: true,
    isNew: true,
    addedOn: '2026-11-18',
  },
  {
    id: 3,
    name: 'Megh',
    slug: 'megh',
    category: 'kurtis',
    price: '[price]',
    colour: 'Olive green',
    description:
      'Olive cotton with soft white motifs and playful tassel ties. Your new go-to for college, office or travel.',
    image: '/products/megh.webp',
    isFeatured: true,
    isNew: false,
    addedOn: '2026-11-10',
  },
  {
    id: 4,
    name: 'Kalyani',
    slug: 'kalyani',
    category: 'kurti-with-dupatta',
    price: '[price]',
    colour: 'Rani pink',
    description:
      'A rani pink kurti with gold-toned buttis and a soft matching dupatta. Made for haldi mornings and family dinners.',
    image: '/products/kalyani.webp',
    isFeatured: true,
    isNew: true,
    addedOn: '2026-11-25',
  },
  {
    id: 5,
    name: 'Yaman',
    slug: 'yaman',
    category: 'kurti-with-dupatta',
    price: '[price]',
    colour: 'Teal blue',
    description:
      'Deep teal cotton with a light, breezy dupatta. Calm, graceful and easy to carry from day to evening.',
    image: '/products/yaman.webp',
    isFeatured: true,
    isNew: false,
    addedOn: '2026-11-05',
  },
  {
    id: 6,
    name: 'Sarson',
    slug: 'sarson',
    category: 'kurti-with-dupatta',
    price: '[price]',
    colour: 'Mustard yellow',
    description:
      'Mustard yellow like a field in bloom, finished with maroon details and a sunny dupatta. Pure festive cheer.',
    image: '/products/sarson.webp',
    isFeatured: true,
    isNew: false,
    addedOn: '2026-11-01',
  },
];

export const SIZES = ['S', 'M', 'L', 'XL'];
