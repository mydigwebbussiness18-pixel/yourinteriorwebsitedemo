export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  image?: string;
  imagePosition?: string;
  blueprintVariant?: 'villa' | 'apartment' | 'turnkey';
}

export type PortfolioCategory =
  | 'All Projects'
  | 'Residential'
  | 'Commercial'
  | 'Kitchen'
  | 'Bedroom'
  | 'Living Room';

export interface PortfolioProject {
  id: string;
  title: string;
  primaryCategory: Exclude<PortfolioCategory, 'All Projects'>;
  categories: Exclude<PortfolioCategory, 'All Projects'>[];
  location: string;
  area: string;
  year: string;
  summary: string;
  materials: string[];
  image?: string;
  imageAlt: string;
  blueprintVariant?: 'apartment-3bhk' | 'commercial-atrium';
  featured?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  cameraPreset: 'overview' | 'louvers' | 'plinth';
  lightingMood: 'golden' | 'evening';
}

export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
  metric: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  role: string;
  projectType: string;
  location: string;
  quote: string;
  outcome: string;
}

export const IMAGES = {
  heroLiving: '/src/assets/images/hero_luxury_living_1795880714962.jpg',
  villaCourtyard: '/src/assets/images/villa_architecture_1795880715868.jpg',
  masterBedroom: '/src/assets/images/royal_master_bedroom_1795880716930.jpg',
  modularKitchen: '/src/assets/images/modern_modular_kitchen_1795880717006.jpg',
  luxuryOffice: '/src/assets/images/luxury_office_commercial_1795880717501.jpg',
  diningApartment: '/src/assets/images/elegant_dining_apartment_1795880717550.jpg',
} as const;

export const STUDIO_STATS: StatItem[] = [
  {
    value: 150,
    suffix: '+',
    label: 'Projects Completed',
    detail: 'Private residences & flagship commercial spaces',
  },
  {
    value: 10,
    suffix: '+',
    label: 'Years Experience',
    detail: 'Architectural mastery across India & Dubai',
  },
  {
    value: 120,
    suffix: '+',
    label: 'Happy Clients',
    detail: 'Multi-generational homes & executive suites',
  },
  {
    value: 25,
    suffix: '+',
    label: 'Design Awards',
    detail: 'Recognized for spatial craft & materiality',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-interior',
    index: '01',
    title: 'Residential Interior Design',
    category: 'Bespoke Homes',
    description:
      'Holistic spatial storytelling tailored to your daily rituals—balancing natural daylight, tactile stone, and quiet architectural proportion.',
    deliverables: ['Spatial Flow Planning', 'Custom Millwork', 'Curated Art & Lighting'],
    image: IMAGES.diningApartment,
  },
  {
    id: 'luxury-villa',
    index: '02',
    title: 'Luxury Villa Design',
    category: 'Estate Architecture',
    description:
      'Grand indoor-outdoor sanctuaries anchored by double-height volumes, travertine courtyards, and handcrafted timber ceilings.',
    deliverables: ['Double-Height Volumes', 'Courtyard Integration', 'Bespoke Stonework'],
    image: IMAGES.villaCourtyard,
  },
  {
    id: 'modern-apartment',
    index: '03',
    title: 'Modern Apartment Interiors',
    category: 'Urban Sanctuaries',
    description:
      'Transforming high-rise residences into serene, clutter-free retreats with concealed storage, acoustic warmth, and panoramic framing.',
    deliverables: ['3BHK & Penthouse Layouts', 'Acoustic Finishes', 'Smart Lighting Scenes'],
    blueprintVariant: 'apartment',
  },
  {
    id: 'commercial-interior',
    index: '04',
    title: 'Commercial Interior Design',
    category: 'Hospitality & Retail',
    description:
      'Memorable flagship boutiques, private lounges, and architectural galleries engineered to elevate brand stature and guest immersion.',
    deliverables: ['Brand Spatial Identity', 'Experiential Lighting', 'Durable Luxury Surfaces'],
    blueprintVariant: 'villa',
  },
  {
    id: 'office-interior',
    index: '05',
    title: 'Office Interior Design',
    category: 'Executive Workspaces',
    description:
      'Refined executive suites and glass-partitioned boardrooms combining walnut acoustics, ergonomic poise, and understated authority.',
    deliverables: ['Boardroom Acoustics', 'Executive Cabins', 'Collaborative Lounges'],
    image: IMAGES.luxuryOffice,
  },
  {
    id: 'modular-kitchen',
    index: '06',
    title: 'Modular Kitchen Design',
    category: 'Culinary Architecture',
    description:
      'Precision-engineered kitchens featuring bookmatched quartzite islands, fluted smoked walnut cabinetry, and integrated European hardware.',
    deliverables: ['Waterfall Stone Islands', 'Concealed Pantry Systems', 'Task LED Integration'],
    image: IMAGES.modularKitchen,
  },
  {
    id: 'bedroom-design',
    index: '07',
    title: 'Bedroom Design',
    category: 'Private Suites',
    description:
      'Restorative master suites layered with fluted walnut paneling, warm limewash plaster, alabaster sconces, and custom walk-in wardrobes.',
    deliverables: ['Bespoke Headboard Walls', 'Walk-In Dressing Rooms', 'Dimmable Cove Lighting'],
    image: IMAGES.masterBedroom,
  },
  {
    id: 'living-room',
    index: '08',
    title: 'Living Room Design',
    category: 'Signature Lounges',
    description:
      'Sculptural gathering spaces defined by statement fireplaces, curved bouclé seating, and dramatic champagne brass chandeliers.',
    deliverables: ['Statement Focal Walls', 'Custom Seating Layouts', 'Layered Ambient Light'],
    image: IMAGES.heroLiving,
  },
  {
    id: 'turnkey-solutions',
    index: '09',
    title: 'Turnkey Interior Solutions',
    category: 'End-to-End Delivery',
    description:
      'Single-point accountability from architectural concept and 3D visualization to civil execution, artisanal joinery, and white-glove handover.',
    deliverables: ['Fixed-Timeline Execution', 'Site Supervision', 'White-Glove Styling'],
    blueprintVariant: 'turnkey',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All Projects',
  'Residential',
  'Commercial',
  'Kitchen',
  'Bedroom',
  'Living Room',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'luxury-modern-villa',
    title: 'Luxury Modern Villa',
    primaryCategory: 'Residential',
    categories: ['Residential', 'Living Room'],
    location: 'Alibaug, Maharashtra',
    area: '8,200 sq. ft.',
    year: '2026',
    summary:
      'A coastal limestone and walnut courtyard residence uniting indoor lounges with an open-air pavilion through seamless Italian crema marfil flooring.',
    materials: ['Limestone Ashlar', 'Burmese Teak', 'Crema Marfil Marble', 'Brushed Bronze'],
    image: IMAGES.villaCourtyard,
    imageAlt: 'Luxury Modern Villa courtyard atrium with timber ceiling beams and olive tree',
    featured: true,
  },
  {
    id: 'contemporary-living-room',
    title: 'Contemporary Living Room',
    primaryCategory: 'Living Room',
    categories: ['Living Room', 'Residential'],
    location: 'Jubilee Hills, Hyderabad',
    area: '2,400 sq. ft.',
    year: '2026',
    summary:
      'Double-height architectural living pavilion anchored by a monolithic Roman travertine hearth, fluted walnut walls, and a suspended brass chandelier.',
    materials: ['Roman Travertine', 'American Walnut', 'Ivory Bouclé', 'Champagne Brass'],
    image: IMAGES.heroLiving,
    imageAlt: 'Double-height contemporary living room with travertine fireplace and brass chandelier',
  },
  {
    id: 'royal-master-bedroom',
    title: 'Royal Master Bedroom',
    primaryCategory: 'Bedroom',
    categories: ['Bedroom', 'Residential'],
    location: 'Lutyens’ Enclave, New Delhi',
    area: '980 sq. ft.',
    year: '2025',
    summary:
      'A hushed, restorative suite framed by full-height fluted walnut joinery with hairline brass inlays, limewash plaster, and alabaster lighting.',
    materials: ['Fluted Walnut', 'Limewash Plaster', 'Alabaster Stone', 'Belgian Linen'],
    image: IMAGES.masterBedroom,
    imageAlt: 'Royal master bedroom with fluted walnut headboard wall and alabaster lamps',
  },
  {
    id: 'modern-modular-kitchen',
    title: 'Modern Modular Kitchen',
    primaryCategory: 'Kitchen',
    categories: ['Kitchen', 'Residential'],
    location: 'Bandra West, Mumbai',
    area: '640 sq. ft.',
    year: '2026',
    summary:
      'Culinary centerpiece sculpted around a bookmatched Taj Mahal quartzite waterfall island, smoked oak tall units, and fluted champagne cabinetry.',
    materials: ['Taj Mahal Quartzite', 'Smoked Walnut', 'Fluted Bronze Laminate', 'Brushed Brass'],
    image: IMAGES.modularKitchen,
    imageAlt: 'Modern modular kitchen with bookmatched quartzite island and travertine bar stools',
  },
  {
    id: 'luxury-office-interior',
    title: 'Luxury Office Interior',
    primaryCategory: 'Commercial',
    categories: ['Commercial'],
    location: 'BKC Financial District, Mumbai',
    area: '5,600 sq. ft.',
    year: '2025',
    summary:
      'An executive wealth-advisory headquarters pairing dark acoustic timber louvers, a monolithic walnut conference table, and bronze-tinted glass.',
    materials: ['Acoustic Walnut Slats', 'Saddle Leather', 'Bronze Glass', 'Terrazzo Stone'],
    image: IMAGES.luxuryOffice,
    imageAlt: 'Luxury executive boardroom with dark walnut table and fluted timber wall',
  },
  {
    id: 'elegant-dining-space',
    title: 'Elegant Dining Space',
    primaryCategory: 'Living Room',
    categories: ['Living Room', 'Residential'],
    location: 'Sadashivanagar, Bengaluru',
    area: '1,150 sq. ft.',
    year: '2026',
    summary:
      'Intimate architectural dining gallery centered around a hand-honed travertine oval table, sculptural brass linear lighting, and warm cove plaster.',
    materials: ['Honed Travertine', 'Ivory Velvet', 'Satin Brass', 'Tadelakt Plaster'],
    image: IMAGES.diningApartment,
    imageAlt: 'Elegant dining room with oval travertine table and linear brass chandelier',
  },
  {
    id: 'premium-3bhk-apartment',
    title: 'Premium 3BHK Apartment',
    primaryCategory: 'Residential',
    categories: ['Residential', 'Living Room', 'Bedroom'],
    location: 'Worli Sea Face, Mumbai',
    area: '3,100 sq. ft.',
    year: '2026',
    summary:
      'Spatial reorganization of a sea-facing 3BHK residence into an uninterrupted lateral gallery with pocket walnut partitions and bespoke material zoning.',
    materials: ['Micro-Terrazzo', 'Quarter-Sawn Oak', 'Champagne Anodized Trim', 'Sheer Linen'],
    imageAlt: 'Architectural floorplan and materiality study for Premium 3BHK Apartment',
    blueprintVariant: 'apartment-3bhk',
  },
  {
    id: 'premium-commercial-space',
    title: 'Premium Commercial Space',
    primaryCategory: 'Commercial',
    categories: ['Commercial'],
    location: 'Indiranagar, Bengaluru',
    area: '4,800 sq. ft.',
    year: '2025',
    summary:
      'Flagship private gallery and luxury hospitality lounge designed around curved travertine portals, museum-grade track optics, and warm walnut millwork.',
    materials: ['Curved Travertine', 'Charred Oak', 'Brushed Champagne Steel', 'Acoustic Plaster'],
    imageAlt: 'Architectural elevation and spatial study for Premium Commercial Space',
    blueprintVariant: 'commercial-atrium',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Initial Consultation',
    duration: 'Week 01',
    description:
      'We begin with an intimate discovery dialogue—understanding your architectural shell, lifestyle cadence, aesthetic aspirations, and investment parameters.',
    cameraPreset: 'overview',
    lightingMood: 'golden',
  },
  {
    step: '02',
    title: 'Concept & Planning',
    duration: 'Weeks 02–03',
    description:
      'Our senior architects draft zoned floorplans, sightline studies, circulation flows, and a cohesive spatial mood narrative.',
    cameraPreset: 'plinth',
    lightingMood: 'golden',
  },
  {
    step: '03',
    title: '3D Design Visualization',
    duration: 'Weeks 04–06',
    description:
      'Experience every volume before construction begins through interactive 3D architectural models, photorealistic renders, and daylight simulations.',
    cameraPreset: 'louvers',
    lightingMood: 'evening',
  },
  {
    step: '04',
    title: 'Material Selection',
    duration: 'Weeks 07–08',
    description:
      'Private curation sessions with natural Italian stone slabs, smoked timber veneers, artisanal brass hardware, and woven upholstery.',
    cameraPreset: 'plinth',
    lightingMood: 'evening',
  },
  {
    step: '05',
    title: 'Execution & Installation',
    duration: 'Weeks 09–20',
    description:
      'Dedicated project engineers oversee civil craftsmanship, precision modular joinery, MEP lighting integration, and strict quality benchmarks.',
    cameraPreset: 'louvers',
    lightingMood: 'golden',
  },
  {
    step: '06',
    title: 'Final Handover',
    duration: 'Completion',
    description:
      'Curated art placement, soft furnishing styling, lighting scene calibration, and a comprehensive white-glove walkthrough of your finished space.',
    cameraPreset: 'overview',
    lightingMood: 'golden',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    index: '01',
    title: 'Customized Design Solutions',
    description:
      'No template repetitions. Every residence and workspace is conceived from first principles around your site orientation and personal collection.',
    metric: '100% Bespoke Millwork',
  },
  {
    index: '02',
    title: 'Experienced Design Professionals',
    description:
      'Led by principal interior architects, structural coordinators, and lighting specialists with over a decade of luxury portfolio delivery.',
    metric: '28+ Studio Specialists',
  },
  {
    index: '03',
    title: 'Premium Material Selection',
    description:
      'Direct sourcing of bookmatched marble, FSC-certified walnut veneers, European modular hardware, and hand-troweled mineral plasters.',
    metric: '140+ Curated Suppliers',
  },
  {
    index: '04',
    title: 'On-Time Project Delivery',
    description:
      'Milestone-locked construction schedules with weekly visual progress dossiers ensure your space opens precisely when promised.',
    metric: '98% Schedule Adherence',
  },
  {
    index: '05',
    title: 'Transparent Pricing',
    description:
      'Itemized bills of quantities and clear material specifications presented upfront—eliminating mid-project surprises or hidden markups.',
    metric: 'Zero Hidden Escalations',
  },
  {
    index: '06',
    title: 'End-to-End Execution',
    description:
      'Seamless single-studio orchestration covering architectural drawing, civil works, custom furniture fabrication, and final styling.',
    metric: 'Single-Point Ownership',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'demo-client-1',
    name: 'Aarav & Meera Singhania',
    initials: 'AS',
    role: 'Homeowners (Sample Client)',
    projectType: 'Luxury Modern Villa',
    location: 'Alibaug',
    quote:
      'Before working with Studio Élégance, our sea-facing shell felt fragmented and overly formal. Their team reimagined the central courtyard with warm limestone and fluted walnut, turning the entire residence into a calm, sunlit retreat.',
    outcome: 'Delivered 7,800 sq. ft. villa turnkey in 6 months',
  },
  {
    id: 'demo-client-2',
    name: 'Rohan Malhotra',
    initials: 'RM',
    role: 'Managing Partner (Sample Client)',
    projectType: 'Executive Office Interior',
    location: 'Mumbai BKC',
    quote:
      'We needed a boardroom and client lounge that communicated quiet authority without feeling sterile. The acoustic timber slats, bronze glazing, and lighting scenes completely transformed how our clients experience our firm.',
    outcome: 'Completed 5,600 sq. ft. workspace on schedule',
  },
  {
    id: 'demo-client-3',
    name: 'Kavya & Siddharth Patel',
    initials: 'KP',
    role: 'Residence Owners (Sample Client)',
    projectType: '3BHK Penthouse & Modular Kitchen',
    location: 'Bengaluru',
    quote:
      'Every millwork detail—from our bookmatched Taj Mahal quartzite kitchen island to the concealed bedroom dressing suite—was visualized in 3D first and executed with remarkable precision on site.',
    outcome: 'Zero budget variance across 3,200 sq. ft. fit-out',
  },
];
