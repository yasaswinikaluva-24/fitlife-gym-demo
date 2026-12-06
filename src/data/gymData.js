import heroGymImg from '../assets/images/hero-gym.jpg'
import aboutTurfImg from '../assets/images/about-turf.jpg'
import galleryStrengthImg from '../assets/images/gallery-strength.jpg'
import galleryCardioImg from '../assets/images/gallery-cardio.jpg'

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Membership', href: '#membership' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export const HERO_DATA = {
  badge: 'Independent Concept Demo • Guntur',
  headlineLead: 'Built for Strength.',
  headlineAccent: 'Engineered for Progress.',
  subtitle:
    'A modern strength, turf conditioning, and mobility concept designed for Fitlife Gym Guntur.',
  image: heroGymImg,
  imageAlt:
    'Dark luxury strength training floor with black power racks and neon lime architectural lighting',
  highlights: [
    {
      label: 'Training Zones',
      value: 'Strength • Turf • Cardio',
    },
    {
      label: 'Coaching Model',
      value: 'Guided & Open Floor',
    },
    {
      label: 'Location Scope',
      value: 'Guntur, AP (Concept)',
    },
  ],
}

export const ABOUT_DATA = {
  eyebrow: '01 / About The Concept',
  title: 'A Focused Environment for',
  accentWord: 'Consistent Training',
  description:
    'A disciplined, clutter-free concept for Fitlife Gym Guntur pairing purposeful training zones with clear coaching pathways.',
  image: aboutTurfImg,
  imageAlt:
    'Functional turf conditioning zone with push sled, kettlebell racks, and dark charcoal walls',
  pillars: [
    {
      id: 'zoned-floor',
      title: 'Purpose-Built Zones',
      detail:
        'Dedicated areas for Olympic barbells, machine hypertrophy, turf sleds, and mobility work.',
    },
    {
      id: 'form-first',
      title: 'Technique-First Coaching',
      detail:
        'Sample programming centered on clean movement mechanics and steady weekly progression.',
    },
    {
      id: 'all-levels',
      title: 'Accessible Onboarding',
      detail:
        'Structured orientation concepts to help beginners build confidence on the floor.',
    },
  ],
  zoneSpecs: [
    { code: 'ZONE 01', name: 'Free Weights & Power Racks', focus: 'Barbell Strength' },
    { code: 'ZONE 02', name: 'Sled Turf & Functional Rig', focus: 'Athletic Conditioning' },
    { code: 'ZONE 03', name: 'Cardio & Ergometer Bay', focus: 'Aerobic Capacity' },
    { code: 'ZONE 04', name: 'Mobility & Stretch Deck', focus: 'Joint Recovery' },
  ],
}

export const PROGRAMS_DATA = [
  {
    id: 'strength-hypertrophy',
    code: 'PRG-01',
    title: 'Strength & Hypertrophy',
    tag: 'Sample Program',
    level: 'Beginner to Advanced',
    schedule: '4–5 Days / Week (Sample)',
    summary:
      'Structured compound barbell and selectorized machine blocks focused on progressive strength and balanced muscular development.',
    focusPoints: ['Compound Lifts', 'Progressive Tracking', 'Accessory Balance'],
    icon: 'Dumbbell',
  },
  {
    id: 'metabolic-hiit',
    code: 'PRG-02',
    title: 'Metabolic Conditioning',
    tag: 'Sample Program',
    level: 'All Fitness Levels',
    schedule: '45-Min Circuits (Sample)',
    summary:
      'High-energy turf intervals combining sled pushes, kettlebell complexes, and ergometer sprints scaled to individual pacing.',
    focusPoints: ['Sled & Turf Work', 'Heart-Rate Pacing', 'Stamina Building'],
    icon: 'Flame',
  },
  {
    id: 'functional-athletic',
    code: 'PRG-03',
    title: 'Functional Movement',
    tag: 'Sample Program',
    level: 'Foundational',
    schedule: '3 Days / Week (Sample)',
    summary:
      'Core stability, unilateral balance, and rotational strength designed to improve everyday movement quality and posture.',
    focusPoints: ['Core Bracing', 'Unilateral Control', 'Postural Health'],
    icon: 'Activity',
  },
  {
    id: 'mobility-recovery',
    code: 'PRG-04',
    title: 'Mobility & Recovery Flow',
    tag: 'Sample Program',
    level: 'Open Access',
    schedule: 'Guided Cool-Downs (Sample)',
    summary:
      'Targeted hip, thoracic, and shoulder mobility sessions paired with controlled breathing to support long-term training consistency.',
    focusPoints: ['Range of Motion', 'Active Decompression', 'Injury Prevention'],
    icon: 'HeartPulse',
  },
]

export const TRAINERS_DATA = [
  {
    id: 'coach-strength',
    badge: 'Demo Content • Sample',
    name: 'Sample Profile 01',
    role: 'Strength & Barbell Mechanics (Sample Role)',
    specialty: 'Sample Focus: Compound Lifts',
    bio: 'Illustrative placeholder profile for strength coaching—representing form guidance on foundational lifts. No real staff names or qualifications are claimed.',
    credentials: ['Demo Placeholder: Movement Mechanics', 'Demo Placeholder: Beginner Onboarding'],
  },
  {
    id: 'coach-conditioning',
    badge: 'Demo Content • Sample',
    name: 'Sample Profile 02',
    role: 'Conditioning & Turf Specialist (Sample Role)',
    specialty: 'Sample Focus: Metabolic Circuits',
    bio: 'Illustrative placeholder profile for conditioning coaching—representing scaled turf and interval sessions. Actual trainer details must be verified with the gym.',
    credentials: ['Demo Placeholder: Turf & Erg Pacing', 'Demo Placeholder: Stamina Blocks'],
  },
  {
    id: 'coach-mobility',
    badge: 'Demo Content • Sample',
    name: 'Sample Profile 03',
    role: 'Functional & Mobility Coach (Sample Role)',
    specialty: 'Sample Focus: Joint Mobility',
    bio: 'Illustrative placeholder profile for mobility coaching—representing movement warm-ups and recovery routines for demonstration purposes only.',
    credentials: ['Demo Placeholder: Mobility Screening', 'Demo Placeholder: Core Stability'],
  },
]

export const MEMBERSHIP_DATA = [
  {
    id: 'foundation',
    tier: 'Sample Tier 01',
    name: 'Foundation Access',
    priceStatus: 'Pricing Confirmed at Club',
    summary:
      'Illustrative entry-level plan outline for independent training floor and cardio bay access.',
    featured: false,
    features: [
      'Illustrative: Open gym & free-weight floor',
      'Illustrative: Cardio & ergometer bay access',
      'Illustrative: Basic floor orientation',
      'Terms & fees verified directly with club',
    ],
    ctaLabel: 'Enquire About Tier 01',
  },
  {
    id: 'all-zone',
    tier: 'Sample Tier 02',
    name: 'All-Zone Performance',
    priceStatus: 'Pricing Confirmed at Club',
    summary:
      'Illustrative multi-zone plan outline combining open floor access with scheduled conditioning blocks.',
    featured: true,
    features: [
      'Illustrative: Full floor & equipment access',
      'Illustrative: Turf & group conditioning blocks',
      'Illustrative: Mobility deck access',
      'Terms & fees verified directly with club',
    ],
    ctaLabel: 'Enquire About Tier 02',
  },
  {
    id: 'coaching-plus',
    tier: 'Sample Tier 03',
    name: 'Guided Coaching Plan',
    priceStatus: 'Custom Quote at Club',
    summary:
      'Illustrative coaching-focused outline for structured weekly check-ins and personalized form feedback.',
    featured: false,
    features: [
      'Illustrative: Structured coach check-ins',
      'Illustrative: Custom training roadmap',
      'Illustrative: Technique review sessions',
      'Terms & fees verified directly with club',
    ],
    ctaLabel: 'Enquire About Tier 03',
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'gal-hero',
    category: 'Strength Floor',
    title: 'Main Power Rack Bay',
    caption: 'Concept visual — Matte black racks & calibrated plates',
    image: heroGymImg,
    span: 'wide',
  },
  {
    id: 'gal-turf',
    category: 'Conditioning',
    title: 'Functional Turf Lane',
    caption: 'Concept visual — Sled track, kettlebells & battle ropes',
    image: aboutTurfImg,
    span: 'standard',
  },
  {
    id: 'gal-cardio',
    category: 'Cardio & HIIT',
    title: 'Ergometer & Air Bike Studio',
    caption: 'Concept visual — Rowers & assault bikes in moody lighting',
    image: galleryCardioImg,
    span: 'standard',
  },
  {
    id: 'gal-barbell',
    category: 'Free Weights',
    title: 'Olympic Lifting Zone',
    caption: 'Concept visual — Knurled steel & chalk station',
    image: galleryStrengthImg,
    span: 'wide',
  },
]

export const CONTACT_PLACEHOLDERS = [
  {
    label: 'Location (Placeholder)',
    value: 'Guntur, Andhra Pradesh',
    note: 'Demo placeholder — exact street address is omitted in this independent concept.',
    icon: 'MapPin',
  },
  {
    label: 'Phone & Email (Placeholder)',
    value: 'Verify via Official Channels',
    note: 'Demo placeholder — no phone number or email address is invented here.',
    icon: 'PhoneCall',
  },
  {
    label: 'Club Timings (Placeholder)',
    value: 'Hours Not Listed',
    note: 'Demo placeholder — confirm operating hours and batch schedules directly with the gym.',
    icon: 'Clock',
  },
]
