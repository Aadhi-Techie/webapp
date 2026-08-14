// -------------------------------------------------------------
// SHAXIAO — product & collection data
// All imagery below is sourced from Shaxiao's real product
// catalogues (Sofa Series, Single Chairs, Dining Chairs,
// Coffee Tables / TV Cabinets, Soft Bed Series).
// Copy is editorial placeholder text for this concept build —
// replace with verified specs before production launch.
// -------------------------------------------------------------

const A = (folder, n) => `/assets/${folder}/${String(n).padStart(2, '0')}.webp`

// Dedicated cinematic hero background — a top-down editorial shot of the
// curved sectional sofa, chosen specifically because the furniture reads
// clearly even at full-bleed viewport scale.
export const HERO_IMAGE = A('sofa', 1)

export const COLLECTIONS = [
  {
    id: 'sofas',
    index: '01',
    name: 'Sofas',
    label: 'SOFAS',
    tagline: 'Sculptural comfort for the living room',
    description:
      'Modular and fixed-configuration sofas built around soft, architectural silhouettes — from cloud-like modular seating to sweeping curved forms.',
    cover: A('sofa', 11),
    heroBg: A('sofa', 17),
  },
  {
    id: 'lounge',
    index: '02',
    name: 'Lounge Chairs',
    label: 'LOUNGE CHAIRS',
    tagline: 'Sculptural single seats with presence',
    description:
      'Statement armchairs and accent seating — sculptural, tactile forms designed to anchor a room on their own.',
    cover: A('single', 22),
    heroBg: A('single', 23),
  },
  {
    id: 'dining',
    index: '03',
    name: 'Dining',
    label: 'DINING',
    tagline: 'Chairs for the table and beyond',
    description:
      'Dining and occasional chairs in leather, boucle and blended metal frames — precise silhouettes for considered interiors.',
    cover: A('dining', 1),
    heroBg: A('dining', 20),
  },
  {
    id: 'tables',
    index: '04',
    name: 'Tables',
    label: 'TABLES',
    tagline: 'Marble, stone and sculpted forms',
    description:
      'Coffee tables and low furniture in natural marble and sculptural metal — quiet centrepieces for the living room.',
    cover: A('coffee', 19),
    heroBg: A('coffee', 1),
  },
  {
    id: 'bedroom',
    index: '05',
    name: 'Bedroom',
    label: 'BEDROOM',
    tagline: 'Beds built for restraint and comfort',
    description:
      'Upholstered beds and headboards — soft geometry, considered proportion, designed to be the quiet centre of a room.',
    cover: A('bed', 8),
    heroBg: A('bed', 4),
  },
  {
    id: 'objects',
    index: '06',
    name: 'Objects',
    label: 'OBJECTS',
    tagline: 'Sculptural pieces & playful forms',
    description:
      'Decorative and sculptural seating objects — expressive pieces that sit between furniture and art.',
    cover: A('single', 35),
    heroBg: A('single', 16),
  },
]

export const PRODUCTS = [
  // ---------------- SOFAS ----------------
  {
    id: 'nimbus-modular-sofa',
    name: 'Nimbus Modular Sofa',
    collection: 'sofas',
    category: 'Sofas',
    image: A('sofa', 16),
    gallery: [A('sofa', 16), A('sofa', 34), A('sofa', 37)],
    description:
      'A cloud-soft modular sofa built from rounded, pillow-like volumes. Configurable across corner and linear layouts for open-plan living rooms.',
    dimensions: 'W 320 · D 180 · H 78 cm (modular — configuration dependent)',
    materials: 'Boucle / velvet upholstery, high-resilience foam, hardwood frame',
  },
  {
    id: 'dune-curved-sofa',
    name: 'Dune Curved Sofa',
    collection: 'sofas',
    category: 'Sofas',
    image: A('sofa', 3),
    gallery: [A('sofa', 3), A('sofa', 4), A('sofa', 11)],
    description:
      'A sweeping curved silhouette designed for open living spaces — soft geometry that defines a room without enclosing it.',
    dimensions: 'W 360 · D 160 · H 74 cm (approx.)',
    materials: 'Performance fabric, hardwood frame, high-density foam',
  },
  {
    id: 'terra-leather-sofa',
    name: 'Terra Leather Sofa',
    collection: 'sofas',
    category: 'Sofas',
    image: A('sofa', 6),
    gallery: [A('sofa', 6), A('sofa', 5), A('sofa', 9)],
    description:
      'A grounded, full-leather sofa with a low profile and deep seat — built for long, unhurried evenings.',
    dimensions: 'W 280 · D 100 · H 72 cm (approx.)',
    materials: 'Full-grain leather, solid wood legs',
  },
  {
    id: 'bloom-petal-sofa',
    name: 'Bloom Petal Sofa',
    collection: 'sofas',
    category: 'Sofas',
    image: A('sofa', 34),
    gallery: [A('sofa', 34), A('sofa', 35), A('sofa', 16)],
    description:
      'Rounded, petal-like cushions in a soft two-tone gradient — a sculptural centrepiece for smaller living rooms.',
    dimensions: 'W 210 · D 95 · H 76 cm (approx.)',
    materials: 'Velvet upholstery, beech frame',
  },
  {
    id: 'monolith-sculpted-sofa',
    name: 'Monolith Sculpted Sofa',
    collection: 'sofas',
    category: 'Sofas',
    image: A('sofa', 18),
    gallery: [A('sofa', 18), A('sofa', 19)],
    description:
      'An architectural, gallery-grade seating sculpture — for lobbies, showrooms and statement interiors.',
    dimensions: 'Made to project specification',
    materials: 'Sculpted composite finish',
  },
  {
    id: 'kyoto-sectional-sofa',
    name: 'Kyoto Sectional',
    collection: 'sofas',
    category: 'Sofas',
    image: A('sofa', 28),
    gallery: [A('sofa', 28), A('sofa', 24), A('sofa', 21)],
    description:
      'A long, low sectional with a warm wood plinth base — built for expansive living and media rooms.',
    dimensions: 'W 420 · D 170 · H 70 cm (approx.)',
    materials: 'Woven fabric, oak-veneer base',
  },

  // ---------------- LOUNGE CHAIRS ----------------
  {
    id: 'petal-swivel-chair-red',
    name: 'Petal Swivel Chair',
    collection: 'lounge',
    category: 'Lounge Chairs',
    image: A('single', 22),
    gallery: [A('single', 22), A('single', 23), A('single', 21)],
    description:
      'A quilted, flower-form swivel chair — soft folded volumes radiating from a central base. A true statement piece.',
    dimensions: 'W 110 · D 100 · H 85 cm (approx.)',
    materials: 'Quilted velvet, swivel steel base',
  },
  {
    id: 'onda-wave-chair',
    name: 'Onda Wave Chair',
    collection: 'lounge',
    category: 'Lounge Chairs',
    image: A('single', 6),
    gallery: [A('single', 6), A('single', 5), A('single', 8)],
    description:
      'A continuous sculpted wave in gradient upholstery — equally at home as an accent seat or a standalone art object.',
    dimensions: 'W 95 · D 80 · H 70 cm (approx.)',
    materials: 'Stretch fabric over moulded foam shell',
  },
  {
    id: 'ridge-wingback-chair',
    name: 'Ridge Wingback Chair',
    collection: 'lounge',
    category: 'Lounge Chairs',
    image: A('single', 19),
    gallery: [A('single', 19), A('single', 20), A('single', 26)],
    description:
      'A tall, tailored wingback with a soft boucle finish — a quiet, comfortable read-and-relax chair.',
    dimensions: 'W 78 · D 82 · H 108 cm (approx.)',
    materials: 'Boucle upholstery, hardwood frame',
  },
  {
    id: 'harlow-swivel-chair',
    name: 'Harlow Swivel Chair',
    collection: 'lounge',
    category: 'Lounge Chairs',
    image: A('single', 32),
    gallery: [A('single', 32), A('single', 31), A('single', 27)],
    description:
      'A compact swivel lounge chair with a metal accent frame — designed for lobbies and reading corners alike.',
    dimensions: 'W 72 · D 76 · H 96 cm (approx.)',
    materials: 'Leather / fabric, brushed metal frame',
  },
  {
    id: 'eames-style-lounge',
    name: 'Classic Lounge & Ottoman',
    collection: 'lounge',
    category: 'Lounge Chairs',
    image: A('single', 38),
    gallery: [A('single', 38), A('single', 37), A('single', 39)],
    description:
      'A mid-century inspired reclining lounge chair and ottoman in moulded wood veneer and leather upholstery.',
    dimensions: 'Chair W 84 · D 87 · H 84 cm · Ottoman W 64 · D 47 · H 40 cm',
    materials: 'Walnut-veneer plywood shell, leather upholstery',
  },
  {
    id: 'togo-style-recliner',
    name: 'Saffron Recline Chair',
    collection: 'lounge',
    category: 'Lounge Chairs',
    image: A('single', 9),
    gallery: [A('single', 9)],
    description:
      'A low, quilted recliner with an extending footrest — deep comfort in a compact silhouette.',
    dimensions: 'W 90 · D 150 · H 95 cm (reclined, approx.)',
    materials: 'Suede-touch fabric, internal recline mechanism',
  },

  // ---------------- DINING ----------------
  {
    id: 'raven-sculptural-chair',
    name: 'Raven Sculptural Chair',
    collection: 'dining',
    category: 'Dining',
    image: A('dining', 1),
    gallery: [A('dining', 1)],
    description:
      'A dramatic, wing-form dining chair in dark lacquer — a striking outlier for the head of the table.',
    dimensions: 'W 60 · D 65 · H 95 cm (approx.)',
    materials: 'Lacquered composite shell',
  },
  {
    id: 'aria-dining-chair',
    name: 'Aria Dining Chair',
    collection: 'dining',
    category: 'Dining',
    image: A('dining', 21),
    gallery: [A('dining', 21), A('dining', 22), A('dining', 23)],
    description:
      'A clean-lined dining chair with a wrapped leather back and slim tapered legs — the everyday essential.',
    dimensions: 'W 52 · D 58 · H 84 cm (approx.)',
    materials: 'Leather upholstery, powder-coated steel legs',
  },
  {
    id: 'cantilever-dining-chair',
    name: 'Cantilever Dining Chair',
    collection: 'dining',
    category: 'Dining',
    image: A('dining', 18),
    gallery: [A('dining', 18), A('dining', 19)],
    description:
      'A cantilevered brass-tone frame supporting a two-tone upholstered shell — dining seating with a jewellery-like base.',
    dimensions: 'W 58 · D 60 · H 80 cm (approx.)',
    materials: 'Fabric upholstery, brass-finish steel frame',
  },
  {
    id: 'boucle-dining-chair',
    name: 'Cove Boucle Dining Chair',
    collection: 'dining',
    category: 'Dining',
    image: A('dining', 7),
    gallery: [A('dining', 7), A('dining', 6)],
    description:
      'A softly quilted dining chair in textural boucle — comfortable, tactile seating for long dinners.',
    dimensions: 'W 55 · D 58 · H 82 cm (approx.)',
    materials: 'Boucle upholstery, solid wood frame',
  },
  {
    id: 'counter-stool',
    name: 'Aria Counter Stool',
    collection: 'dining',
    category: 'Dining',
    image: A('dining', 37),
    gallery: [A('dining', 37), A('dining', 38), A('dining', 39)],
    description:
      'A matching counter-height stool to the Aria dining chair — for kitchen islands and breakfast bars.',
    dimensions: 'W 45 · D 50 · H 108 cm (approx.)',
    materials: 'Leather upholstery, powder-coated steel legs',
  },

  // ---------------- TABLES ----------------
  {
    id: 'monolith-marble-table',
    name: 'Monolith Marble Table',
    collection: 'tables',
    category: 'Tables',
    image: A('coffee', 17),
    gallery: [A('coffee', 17), A('coffee', 33), A('coffee', 26)],
    description:
      'A round coffee table cut from natural marble, set on a slender sculpted base — a quiet, permanent centrepiece.',
    dimensions: 'Ø 100 · H 35 cm (approx.)',
    materials: 'Natural marble top, metal base',
  },
  {
    id: 'fault-line-table',
    name: 'Fault Line Coffee Table',
    collection: 'tables',
    category: 'Tables',
    image: A('coffee', 25),
    gallery: [A('coffee', 25), A('coffee', 19), A('coffee', 18)],
    description:
      'An angular, faceted marble-top table with a matte black base — architectural geometry for the living room.',
    dimensions: 'W 120 · D 65 · H 32 cm (approx.)',
    materials: 'Marble top, blackened steel base',
  },
  {
    id: 'strata-nesting-tables',
    name: 'Strata Nesting Tables',
    collection: 'tables',
    category: 'Tables',
    image: A('coffee', 9),
    gallery: [A('coffee', 9), A('coffee', 1)],
    description:
      'A pair of nesting tables in book-matched marble — flexible surfaces for everyday living.',
    dimensions: 'Large Ø 70 · H 33 cm / Small Ø 45 · H 28 cm',
    materials: 'Marble tops, metal frames',
  },
  {
    id: 'glass-box-table',
    name: 'Glass Box Table',
    collection: 'tables',
    category: 'Tables',
    image: A('coffee', 31),
    gallery: [A('coffee', 31)],
    description:
      'A minimal glass-and-metal coffee table with a boxed silhouette — quiet transparency for compact rooms.',
    dimensions: 'W 110 · D 65 · H 35 cm (approx.)',
    materials: 'Tempered glass, brushed metal frame',
  },

  // ---------------- BEDROOM ----------------
  {
    id: 'aster-upholstered-bed',
    name: 'Aster Upholstered Bed',
    collection: 'bedroom',
    category: 'Bedroom',
    image: A('bed', 8),
    gallery: [A('bed', 8), A('bed', 4), A('bed', 25)],
    description:
      'A generously upholstered bed with a tall, softly padded headboard — designed to be the calm centre of the room.',
    dimensions: 'King W 200 · L 220 · Headboard H 130 cm (approx.)',
    materials: 'Fabric / leather upholstery, solid wood frame',
  },
  {
    id: 'linear-panel-bed',
    name: 'Linear Panel Bed',
    collection: 'bedroom',
    category: 'Bedroom',
    image: A('bed', 39),
    gallery: [A('bed', 39), A('bed', 40)],
    description:
      'A channel-quilted headboard in deep jewel-tone velvet — a refined, hotel-suite silhouette.',
    dimensions: 'King W 200 · L 220 · Headboard H 120 cm (approx.)',
    materials: 'Velvet upholstery, solid wood frame',
  },
  {
    id: 'dune-low-bed',
    name: 'Dune Low Platform Bed',
    collection: 'bedroom',
    category: 'Bedroom',
    image: A('bed', 20),
    gallery: [A('bed', 20), A('bed', 1)],
    description:
      'A low, minimal platform bed with a slim wraparound headboard — for pared-back contemporary bedrooms.',
    dimensions: 'King W 200 · L 220 · H 90 cm (approx.)',
    materials: 'Leather upholstery, engineered wood base',
  },
  {
    id: 'como-round-headboard-bed',
    name: 'Como Bed',
    collection: 'bedroom',
    category: 'Bedroom',
    image: A('bed', 16),
    gallery: [A('bed', 16), A('bed', 13)],
    description:
      'A clean-lined bed with a soft, rounded headboard profile — understated comfort for everyday living.',
    dimensions: 'Queen W 180 · L 210 · Headboard H 110 cm (approx.)',
    materials: 'Fabric upholstery, solid wood legs',
  },

  // ---------------- OBJECTS ----------------
  {
    id: 'ursa-sculptural-chaise',
    name: 'Ursa Sculptural Chaise',
    collection: 'objects',
    category: 'Objects',
    image: A('single', 35),
    gallery: [A('single', 35), A('single', 36)],
    description:
      'A soft, figurative sculptural seat — part furniture, part object, designed to surprise and delight in a considered interior.',
    dimensions: 'W 150 · D 60 · H 55 cm (approx.)',
    materials: 'Faux-fur / boucle upholstery, foam core',
  },
  {
    id: 'cirrus-dog-stool',
    name: 'Cirrus Stool (Set)',
    collection: 'objects',
    category: 'Objects',
    image: A('single', 17),
    gallery: [A('single', 17), A('single', 16)],
    description:
      'A playful, sculptural stool family in a family of saturated colours — for children\'s rooms, showrooms and lobbies.',
    dimensions: 'W 70 · D 35 · H 55 cm (approx., per piece)',
    materials: 'Velvet upholstery, foam core, hardwood legs',
  },
  {
    id: 'blossom-side-chair',
    name: 'Blossom Textural Chair',
    collection: 'objects',
    category: 'Objects',
    image: A('single', 28),
    gallery: [A('single', 28)],
    description:
      'A richly textured, petal-clad accent chair — a soft sculptural moment for a reading corner or gallery wall.',
    dimensions: 'W 85 · D 80 · H 78 cm (approx.)',
    materials: 'Layered textile petals, foam core',
  },
  {
    id: 'panda-lounge-object',
    name: 'Panda Lounge Set',
    collection: 'objects',
    category: 'Objects',
    image: A('single', 1),
    gallery: [A('single', 1)],
    description:
      'A characterful lounge chair and ottoman pairing — a conversation piece for family and hospitality spaces.',
    dimensions: 'Chair W 110 · D 75 · H 85 cm (approx.)',
    materials: 'Short-pile textile upholstery, foam core',
  },
]

export function getProductsByCollection(collectionId) {
  return PRODUCTS.filter((p) => p.collection === collectionId)
}

export function getCollection(collectionId) {
  return COLLECTIONS.find((c) => c.id === collectionId)
}
