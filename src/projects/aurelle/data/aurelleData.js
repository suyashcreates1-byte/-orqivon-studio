import heroRetreatJpg from '../assets/hero-retreat.jpg'
import heroRetreatWebp from '../assets/hero-retreat.webp'
import heroRetreatSmWebp from '../assets/hero-retreat-sm.webp'

import suitePavilionJpg from '../assets/suite-pavilion.jpg'
import suitePavilionWebp from '../assets/suite-pavilion.webp'
import suitePavilionSmWebp from '../assets/suite-pavilion-sm.webp'

import diningTableJpg from '../assets/dining-table.jpg'
import diningTableWebp from '../assets/dining-table.webp'
import diningTableSmWebp from '../assets/dining-table-sm.webp'

import wellnessSanctuaryJpg from '../assets/wellness-sanctuary.jpg'
import wellnessSanctuaryWebp from '../assets/wellness-sanctuary.webp'
import wellnessSanctuarySmWebp from '../assets/wellness-sanctuary-sm.webp'

export const AURELLE_MEDIA = {
  hero: {
    jpg: heroRetreatJpg,
    webp: heroRetreatWebp,
    webpSm: heroRetreatSmWebp,
    width: 1376,
    height: 768,
    smWidth: 720,
  },
  suite: {
    jpg: suitePavilionJpg,
    webp: suitePavilionWebp,
    webpSm: suitePavilionSmWebp,
    width: 1200,
    height: 896,
    smWidth: 640,
  },
  dining: {
    jpg: diningTableJpg,
    webp: diningTableWebp,
    webpSm: diningTableSmWebp,
    width: 1200,
    height: 896,
    smWidth: 640,
  },
  wellness: {
    jpg: wellnessSanctuaryJpg,
    webp: wellnessSanctuaryWebp,
    webpSm: wellnessSanctuarySmWebp,
    width: 1200,
    height: 896,
    smWidth: 640,
  },
}

export const ACCOMMODATIONS = [
  {
    id: 'forest-pavilion',
    num: '01',
    name: 'Forest Pavilion',
    subtitle: 'Timber, glass & private cedar terrace',
    area: '78 m²',
    guests: '2 Guests',
    summary:
      'Cantilevered above mossy granite, the Forest Pavilion frames uninterrupted canopy views through floor-to-ceiling low-iron glass.',
    details:
      'Designed around a central hearth of honed travertine, this single-level sanctuary pairs brushed white oak millwork with raw Belgian linen and an outdoor soaking tub.',
    features: [
      'Private cedar deck with forest-facing soaking tub',
      'Honed travertine hearth and radiant stone floors',
      'Custom oak joinery and organic linen bedding',
      'Acoustic stillness with zero television intrusion',
    ],
    media: AURELLE_MEDIA.hero,
    alt: 'Minimalist timber and glass Forest Pavilion nestled beside a quiet reflecting pool in a misty pine forest',
  },
  {
    id: 'travertine-suite',
    num: '02',
    name: 'Travertine Suite',
    subtitle: 'Limewash plaster, white oak & morning light',
    area: '96 m²',
    guests: '2–3 Guests',
    summary:
      'Softly diffused daylight moves across hand-troweled limewash walls, warm oak floors, and sculptural stone surfaces.',
    details:
      'Conceived as a study in tactile restraint, the Travertine Suite features a recessed reading alcove, bespoke ceramic lighting, and a deep mineral stone bath.',
    features: [
      'Hand-troweled mineral limewash walls and oak flooring',
      'Private tea & pour-over bar with local stoneware',
      'Deep carved stone bath overlooking the birch grove',
      'Sheer natural linen drapery and dimmable warm lighting',
    ],
    media: AURELLE_MEDIA.suite,
    alt: 'Quiet luxury Travertine Suite interior with limewash walls, white oak wood, and low-profile cream linen bed',
  },
  {
    id: 'ridge-residence',
    num: '03',
    name: 'Ridge Residence',
    subtitle: 'Two-pavilion sanctuary for unhurried stays',
    area: '155 m²',
    guests: 'Up to 4 Guests',
    summary:
      'Set along the highest quiet ridge of the conceptual estate, offering expansive living space, a private dining table, and thermal plunge.',
    details:
      'Ideal for extended retreats, the Ridge Residence connects two architectural volumes via a sheltered stone courtyard with an outdoor fire pit and private thermal pool.',
    features: [
      'Two bedrooms with en-suite travertine wet rooms',
      'Private charred-oak dining room for in-pavilion tastings',
      'Sheltered courtyard with outdoor thermal plunge',
      'Dedicated study desk overlooking the valley mist',
    ],
    media: AURELLE_MEDIA.wellness,
    alt: 'Private stone thermal plunge and cedar sanctuary surrounded by mossy boulders and misty forest trees',
  },
]

export const EXPERIENCES = [
  {
    id: 'dining',
    label: '01 — Dining',
    title: 'Hearth & Foraged Table',
    subtitle: 'Seasonal cooking shaped by fire, smoke, and valley produce.',
    description:
      'At AURELLE, dining is unhurried and intimate. A single nightly tasting menu evolves with what is harvested from the surrounding woodlands and small regional growers—served on handmade stoneware beside a warm open hearth.',
    highlights: [
      'Twelve-seat charred-oak communal & private tables',
      'Wood-fired fermentation, wild herbs, and cellar pairings',
      'Quiet morning breakfast delivered to your pavilion',
    ],
    media: AURELLE_MEDIA.dining,
    alt: 'Dark charred oak dining table set with handmade stoneware plates, linen napkins, and warm beeswax candles',
  },
  {
    id: 'wellness',
    label: '02 — Wellness',
    title: 'Thermal Cedar & Stone',
    subtitle: 'Elemental contrast bathing in open forest air.',
    description:
      'Carved into natural granite boulders beneath tall cedars, the thermal sanctuary invites guests to move slowly between wood-fired sauna heat, cold mountain spring plunges, and silent rest lounges.',
    highlights: [
      'Outdoor stacked-stone mineral thermal plunge pool',
      'Aromatic cedar sauna with panoramic forest glazing',
      'Botanical body rituals using cold-pressed oils',
    ],
    media: AURELLE_MEDIA.wellness,
    alt: 'Stacked-stone thermal plunge pool with rising steam beside a cedar sauna in a misty forest',
  },
  {
    id: 'nature',
    label: '03 — Nature',
    title: 'Valley & Quiet Trails',
    subtitle: 'Unscripted hours across forty acres of protected woodland.',
    description:
      'Mornings begin with mist rising off the reflecting water and wind moving through old-growth pine. Explore marked ridge footpaths, sketch by the water, or simply read without schedule.',
    highlights: [
      'Guided dawn botanical walks and foraging sessions',
      'Private reflecting-pool meditation decks',
      'Stargazing clearings with zero light pollution',
    ],
    media: AURELLE_MEDIA.hero,
    alt: 'Architectural retreat pavilion beside a still reflecting pool surrounded by misty pine and cedar trees',
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Dawn at the Reflecting Pool',
    category: 'Architecture',
    media: AURELLE_MEDIA.hero,
    alt: 'AURELLE timber and travertine pavilion reflected in calm water at golden hour',
    span: 'wide',
  },
  {
    id: 'g2',
    title: 'Limewash & Linen Stillness',
    category: 'Interiors',
    media: AURELLE_MEDIA.suite,
    alt: 'Sunlit Travertine Suite bedroom with warm oak and cream linen textures',
    span: 'normal',
  },
  {
    id: 'g3',
    title: 'Evening Stoneware Setting',
    category: 'Dining',
    media: AURELLE_MEDIA.dining,
    alt: 'Moody candlelight over charred oak dining table and handmade ceramics',
    span: 'normal',
  },
  {
    id: 'g4',
    title: 'Mineral Steam at First Light',
    category: 'Wellness',
    media: AURELLE_MEDIA.wellness,
    alt: 'Steaming stone thermal pool beside mossy forest boulders at dawn',
    span: 'wide',
  },
]
