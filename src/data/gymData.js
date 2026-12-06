import heroAthleteImg from '../assets/images/hero-athlete.webp'
import aboutCoachingImg from '../assets/images/about-coaching.webp'
import galleryGroupImg from '../assets/images/gallery-group.webp'
import galleryCardioAthleteImg from '../assets/images/gallery-cardio-athlete.webp'
import trainer1Img from '../assets/images/trainer-1.webp'
import trainer2Img from '../assets/images/trainer-2.webp'
import trainer3Img from '../assets/images/trainer-3.webp'

/**
 * Central gym template configuration.
 * Edit this file to rebrand the template, update contact placeholders,
 * customize programs, trainer profiles, membership tiers, and gallery media.
 */
export const BRAND_CONFIG = {
  nameLead: 'ELEVATE',
  nameAccent: 'FITNESS',
  fullName: 'ELEVATE FITNESS',
  tagline: 'MODERN GYM TEMPLATE',
  demoBadge: 'Template Demo',
  demoNotice:
    'Configurable gym website template with sample placeholder content. Replace with verified studio details before publishing.',
  navCtaLabel: 'Enquire Now',
  footerSummary:
    'A modern, dark-themed gym website template built with React and Vite. Easily rebrand and configure all studio content from src/data/gymData.js.',
  copyrightNote: 'Gym Website Template • Built with React & Vite',
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Membership', href: '#membership' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export const HERO_3D_CONFIG = {
  /**
   * Place an optimized rigged GLB/GLTF fitness athlete model at public/models/athlete.glb
   * to automatically replace the editorial placeholder with the interactive 3D character.
   */
  modelUrl: '/models/athlete.glb',
  placeholderImage: heroAthleteImg,
  placeholderAlt:
    'Photorealistic athlete placeholder inside dark studio lighting until a rigged 3D GLB model is provided',
  placeholderNotice:
    'Interactive 3D Strength Rig • Add public/models/athlete.glb for 3D Avatar',
  animationStates: [
    { id: 'idle', label: 'Ready Rest', clipNames: ['Idle', 'idle', 'Breathing'] },
    { id: 'posture', label: 'Set Stance', clipNames: ['Posture', 'Stand', 'Ready'] },
    { id: 'workout', label: 'Controlled Lift', clipNames: ['Curl', 'Lift', 'Workout', 'Exercise'] },
  ],
  cameraPresets: [
    { id: 'threeQuarter', label: '3/4 View', position: [1.85, 1.05, 3.35] },
    { id: 'front', label: 'Front', position: [0, 0.92, 3.65] },
    { id: 'profile', label: 'Side Rim', position: [-2.65, 1.0, 2.35] },
  ],
}

export const HERO_DATA = {
  badge: 'Strength • Conditioning • Lifestyle',
  headlineLead: 'TRAIN STRONG.',
  headlineAccent: 'LIVE BETTER.',
  subtitle:
    'Build strength, improve endurance and create a healthier lifestyle with training that moves you forward.',
  primaryCta: {
    label: 'Explore Memberships',
    href: '#membership',
  },
  secondaryCta: {
    label: 'Explore Programs',
    href: '#programs',
  },
  image: heroAthleteImg,
  imageAlt:
    'Athletic man preparing to lift an Olympic barbell inside a dark strength training gym',
  highlights: [
    {
      label: 'Training Spaces',
      value: 'Strength • Turf • Cardio',
    },
    {
      label: 'Coaching Options',
      value: '1-on-1 & Group Sessions',
    },
    {
      label: 'Training Levels',
      value: 'Beginner to Advanced',
    },
  ],
}

export const ABOUT_DATA = {
  eyebrow: '01 / About The Studio',
  title: 'Built Around Purposeful',
  accentWord: 'Daily Movement',
  description:
    'Designed for focused training without distractions—combining quality equipment, guided coaching, and structured spaces for every fitness level.',
  image: aboutCoachingImg,
  imageAlt:
    'Personal trainer guiding an adult client through a kettlebell squat in a modern dark gym',
  mediaTag: '1-on-1 & Functional Training',
  pillars: [
    {
      id: 'zoned-floor',
      title: 'Purpose-Built Training Floor',
      detail:
        'Dedicated zones for free weights, functional turf conditioning, cardio endurance, and mobility work.',
    },
    {
      id: 'coaching-clarity',
      title: 'Technique-First Guidance',
      detail:
        'Programming focused on clean movement mechanics, progressive strength, and sustainable habits.',
    },
    {
      id: 'inclusive-pace',
      title: 'Adaptable for Every Level',
      detail:
        'Scalable training pathways that support newcomers building foundations and experienced athletes pushing performance.',
    },
  ],
  zoneSpecs: [
    { code: 'ZONE 01', name: 'Free Weights & Power Racks', focus: 'Barbell Strength' },
    { code: 'ZONE 02', name: 'Turf & Functional Rig', focus: 'Athletic Conditioning' },
    { code: 'ZONE 03', name: 'Cardio & Ergometer Bay', focus: 'Endurance Capacity' },
    { code: 'ZONE 04', name: 'Mobility & Recovery Area', focus: 'Joint Health' },
  ],
}

export const PROGRAMS_DATA = [
  {
    id: 'strength-conditioning',
    code: 'PRG-01',
    title: 'Strength & Conditioning',
    tag: 'Sample Program',
    level: 'All Levels (Scalable)',
    schedule: '4–5 Sessions / Week (Sample)',
    summary:
      'Progressive barbell, dumbbell, and resistance training designed to build lean muscle, joint stability, and total-body force.',
    focusPoints: ['Compound Lifts', 'Progressive Load', 'Core Stability'],
    icon: 'Dumbbell',
  },
  {
    id: 'personal-training',
    code: 'PRG-02',
    title: 'Personal Training',
    tag: 'Sample Program',
    level: 'Tailored 1-on-1',
    schedule: 'By Appointment (Sample)',
    summary:
      'Individualized coaching built around your schedule, movement history, and performance goals with direct technique feedback.',
    focusPoints: ['Custom Programming', 'Form Coaching', 'Progress Check-Ins'],
    icon: 'UserCheck',
  },
  {
    id: 'hiit-functional',
    code: 'PRG-03',
    title: 'HIIT & Functional Fitness',
    tag: 'Sample Program',
    level: 'Beginner to Advanced',
    schedule: '45-Min Circuits (Sample)',
    summary:
      'High-intensity turf intervals pairing kettlebells, sleds, and athletic movement patterns to boost agility and work capacity.',
    focusPoints: ['Turf Intervals', 'Metabolic Output', 'Athletic Mobility'],
    icon: 'Flame',
  },
  {
    id: 'cardio-endurance',
    code: 'PRG-04',
    title: 'Cardio & Endurance',
    tag: 'Sample Program',
    level: 'Open Access',
    schedule: 'Flexible Pacing (Sample)',
    summary:
      'Structured aerobic and anaerobic conditioning blocks using curved treadmills, rowers, and air bikes to strengthen stamina.',
    focusPoints: ['Heart-Rate Zones', 'Pacing Control', 'Aerobic Base'],
    icon: 'HeartPulse',
  },
  {
    id: 'group-fitness',
    code: 'PRG-05',
    title: 'Group Fitness',
    tag: 'Sample Program',
    level: 'Community Sessions',
    schedule: 'Daily Class Blocks (Sample)',
    summary:
      'Coach-led small-group workouts combining conditioning drills and strength circuits in an energizing team environment.',
    focusPoints: ['Coach-Led Energy', 'Team Accountability', 'Full-Body Drills'],
    icon: 'Users',
  },
]

export const TRAINERS_DATA = [
  {
    id: 'trainer-01',
    badge: 'Sample Profile • Demo Content',
    name: 'Sample Coach 01',
    role: 'Strength & Conditioning Coach',
    specialty: 'Barbell Mechanics • Progressive Strength',
    image: trainer1Img,
    imageAlt: 'Portrait of a male strength and conditioning coach in a dark modern gym',
    bio: 'Sample biography placeholder: focuses on foundational barbell technique, balanced strength programming, and steady weekly progression.',
    credentials: [
      'Sample Credential Placeholder (Verify Before Launch)',
      'Specialization: Strength & Hypertrophy Basics',
    ],
  },
  {
    id: 'trainer-02',
    badge: 'Sample Profile • Demo Content',
    name: 'Sample Coach 02',
    role: 'HIIT & Group Fitness Coach',
    specialty: 'Functional Circuits • Endurance Pacing',
    image: trainer2Img,
    imageAlt: 'Portrait of a female conditioning and group fitness coach in a dark gym studio',
    bio: 'Sample biography placeholder: leads high-energy group conditioning sessions with scalable intensity options for diverse fitness levels.',
    credentials: [
      'Sample Credential Placeholder (Verify Before Launch)',
      'Specialization: Group Conditioning & Turf Drills',
    ],
  },
  {
    id: 'trainer-03',
    badge: 'Sample Profile • Demo Content',
    name: 'Sample Coach 03',
    role: 'Personal Trainer & Mobility Specialist',
    specialty: '1-on-1 Coaching • Movement Quality',
    image: trainer3Img,
    imageAlt: 'Portrait of a male personal trainer and mobility coach inside a functional fitness gym',
    bio: 'Sample biography placeholder: guides clients through movement assessments, joint mobility warm-ups, and consistent habit-building.',
    credentials: [
      'Sample Credential Placeholder (Verify Before Launch)',
      'Specialization: Onboarding & Mobility Flow',
    ],
  },
]

export const MEMBERSHIP_DATA = [
  {
    id: 'starter',
    tier: 'Plan 01 • Placeholder',
    name: 'Starter',
    pricePlaceholder: 'Editable Price Placeholder',
    priceNote: 'Replace with verified monthly or annual rate in gymData.js',
    summary:
      'Editable entry-level membership outline suited for independent open-floor and cardio training.',
    featured: false,
    features: [
      'Placeholder: Open strength & free-weight floor access',
      'Placeholder: Cardio & endurance equipment bay',
      'Placeholder: Initial equipment orientation option',
      'Edit inclusions & club terms in gymData.js',
    ],
    ctaLabel: 'Enquire About Starter',
  },
  {
    id: 'performance',
    tier: 'Plan 02 • Placeholder',
    name: 'Performance',
    pricePlaceholder: 'Editable Price Placeholder',
    priceNote: 'Replace with verified monthly or annual rate in gymData.js',
    summary:
      'Editable all-access membership outline combining open floor training with scheduled group conditioning sessions.',
    featured: true,
    features: [
      'Placeholder: Full floor, turf & cardio access',
      'Placeholder: Scheduled group fitness & HIIT classes',
      'Placeholder: Mobility & recovery zone access',
      'Edit inclusions & club terms in gymData.js',
    ],
    ctaLabel: 'Enquire About Performance',
  },
  {
    id: 'elite',
    tier: 'Plan 03 • Placeholder',
    name: 'Elite',
    pricePlaceholder: 'Editable Price Placeholder',
    priceNote: 'Replace with verified coaching tier rate in gymData.js',
    summary:
      'Editable coaching-focused membership outline built for tailored programming and regular 1-on-1 check-ins.',
    featured: false,
    features: [
      'Placeholder: Everything in Performance tier',
      'Placeholder: Dedicated personal training sessions',
      'Placeholder: Customized weekly training roadmap',
      'Edit inclusions & club terms in gymData.js',
    ],
    ctaLabel: 'Enquire About Elite',
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'gal-strength',
    category: 'Strength',
    title: 'Strength & Barbell Zone',
    caption: 'Power racks, calibrated plates, and dedicated lifting platforms',
    image: heroAthleteImg,
    alt: 'Athlete setting up for a barbell deadlift beside a black power rack',
    span: 'wide',
  },
  {
    id: 'gal-personal',
    category: 'Personal Training',
    title: '1-on-1 Coaching Floor',
    caption: 'Hands-on form feedback and guided functional movement sessions',
    image: aboutCoachingImg,
    alt: 'Personal trainer coaching an adult woman performing a kettlebell squat',
    span: 'standard',
  },
  {
    id: 'gal-cardio',
    category: 'Cardio',
    title: 'Cardio & Endurance Studio',
    caption: 'Curved treadmills and conditioning bays for stamina training',
    image: galleryCardioAthleteImg,
    alt: 'Female athlete running on a curved manual treadmill in a dark cardio studio',
    span: 'standard',
  },
  {
    id: 'gal-group',
    category: 'Group Fitness',
    title: 'Group Conditioning Turf',
    caption: 'Coach-led battle rope and functional turf team sessions',
    image: galleryGroupImg,
    alt: 'Small group of adult athletes performing battle rope intervals on dark gym turf',
    span: 'wide',
  },
]

export const CONTACT_INFO = [
  {
    label: 'Studio Address (Placeholder)',
    value: 'City / Street Address Placeholder',
    note: 'Editable placeholder — configure your verified studio location in src/data/gymData.js.',
    icon: 'MapPin',
  },
  {
    label: 'Phone & Email (Placeholder)',
    value: 'Contact Details Not Configured',
    note: 'Editable placeholder — add your official studio phone and email in src/data/gymData.js.',
    icon: 'PhoneCall',
  },
  {
    label: 'Opening Hours (Placeholder)',
    value: 'Schedule Placeholder',
    note: 'Editable placeholder — add verified weekday and weekend operating hours here.',
    icon: 'Clock',
  },
]
