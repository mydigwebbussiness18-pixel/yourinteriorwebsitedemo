export const BUSINESS_INFO = {
  name: 'SHILLJA DESIGN STUDIO',
  founder: 'Ayush Chaudhary',
  founderRole: 'Founder & Designer',
  founderInstagramUrl: 'https://www.instagram.com/ayushpatel1002/',
  founderInstagramHandle: '@ayushpatel1002',
  category: 'Architect & Interior Designer',
  address:
    'Adani, Near Vaishnodevi Circle, Shantigram, Ahmedabad, Gujarat – 382501, India',
  shortAddress: 'Adani, Near Vaishnodevi Circle, Shantigram, Ahmedabad',
  cityState: 'Ahmedabad, Gujarat – 382501',
  phoneDisplay: '+91 8154017555',
  phoneHref: 'tel:+918154017555',
  whatsappDigits: '918154017555',
  email: 'info@shilljadesignstudio.com',
  emailHref: 'mailto:info@shilljadesignstudio.com',
  secondaryEmail: 'Shilljadesignstudio@gmail.com',
  secondaryEmailHref: 'mailto:Shilljadesignstudio@gmail.com',
  instagramUrl: 'https://www.instagram.com/shilljadesignstudio/',
  instagramHandle: '@shilljadesignstudio',
  facebookUrl:
    'https://www.facebook.com/1264333210107702?ref=PROFILE_EDIT_xav_ig_profile_page_web',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=SHILLJA+DESIGN+STUDIO+Adani+Near+Vaishnodevi+Circle+Shantigram+Ahmedabad+Gujarat+382501',
  googleRating: '5.0',
  googleReviewCount: 32,
  businessHours: '9:30 AM – 7:30 PM',
  logoUrl: '/assets/aistudio/image_559857ea.webp',
} as const;

export const STUDIO_ASSETS = {
  brandCard: '/assets/aistudio/image_ab7c3d07.webp', // 16:9
  founderPhoto: '/assets/aistudio/image_afde45a9.webp', // 1:1 Founder portrait
  servicesBoard: '/assets/aistudio/image_c05de8b3.webp', // 4:5
  sampadSlide1: '/assets/aistudio/image_a46da289.webp', // 4:5 (01/05)
  sampadSlide2: '/assets/aistudio/image_149128fe.webp', // 4:5 (02/05)
  sampadSlide3: '/assets/aistudio/image_272c6715.webp', // 4:5 (03/05)
  sampadSlide4: '/assets/aistudio/image_da997436.webp', // 4:5 (04/05)
  sampadSlide5: '/assets/aistudio/image_24c5e189.webp', // 4:5 (05/05)
  sampadSiteExecution: '/assets/aistudio/image_70cfc443.webp', // 3:4 (Site carpentry progress)
  satyamSkylineWip: '/assets/aistudio/image_03bf917b.webp', // 4:5 (Satyam Skyline WIP)
  renderLivingMandir: '/assets/aistudio/image_02f71755.webp', // 16:9
  renderLivingBedroom: '/assets/aistudio/image_9e70d0dc.webp', // 16:9
  renderLivingKitchen: '/assets/aistudio/image_6cffd3e2.webp', // 16:9
  renderWaveBedroom: '/assets/aistudio/image_3a09f4aa.webp', // 16:9
  renderModularKitchen: '/assets/aistudio/image_a519eaec.webp', // 16:9
} as const;

export interface StudioHighlight {
  label: string;
  value: string;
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
  hasTextOverlay?: boolean;
  aspectRatio?: '16/9' | '4/5' | '4/3';
  blueprintVariant?:
    | 'villa'
    | 'apartment'
    | 'turnkey'
    | 'commercial-atrium';
}

export type PortfolioCategory =
  | 'All Projects'
  | 'Residential'
  | 'Living Room'
  | 'Bedroom'
  | 'Kitchen'
  | 'Commercial'
  | 'Architecture';

export interface PortfolioProject {
  id: string;
  title: string;
  primaryCategory: Exclude<PortfolioCategory, 'All Projects'>;
  categories: Exclude<PortfolioCategory, 'All Projects'>[];
  statusLabel: string;
  summary: string;
  designConcept: string;
  materials: string[];
  image?: string;
  imageAlt: string;
  hasTextOverlay?: boolean;
  aspectRatio?: '16/9' | '4/5' | '3/4' | '4/3';
  galleryImages?: { src: string; alt: string; hasTextOverlay?: boolean }[];
  blueprintVariant?: 'apartment-3bhk' | 'commercial-atrium';
}

export interface BeforeAfterProject {
  id: string;
  title: string;
  spaceType: string;
  description: string;
  isGenuineSitePair: boolean;
  beforeLabel: string;
  afterLabel: string;
  beforeImage?: string;
  beforeImageAlt?: string;
  beforeVariant?: 'living-shell' | 'bedroom-shell' | 'kitchen-shell' | 'office-shell';
  afterImage: string;
  afterImageAlt: string;
  aspectRatio: '4/5' | '16/9';
}

export interface VisualizationConcept {
  id: string;
  title: string;
  category: string;
  conceptNote: string;
  image: string;
  imageAlt: string;
  aspectRatio: '16/9' | '4/5';
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  cameraPreset: 'overview' | 'louvers' | 'plinth';
  lightingMood: 'golden' | 'evening';
}

export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
  iconName: 'compass' | 'userCheck' | 'layers' | 'scale' | 'sparkles' | 'award';
}

export const IMAGES = {
  heroLiving: '/src/assets/images/hero_luxury_living_1795880714962.webp',
  villaCourtyard: '/src/assets/images/villa_architecture_1795880715868.webp',
  masterBedroom: '/src/assets/images/royal_master_bedroom_1795880716930.webp',
  modularKitchen: '/src/assets/images/modern_modular_kitchen_1795880717006.webp',
  luxuryOffice: '/src/assets/images/luxury_office_commercial_1795880717501.webp',
  diningApartment: '/src/assets/images/elegant_dining_apartment_1795880717550.webp',
} as const;

export const STUDIO_HIGHLIGHTS: StudioHighlight[] = [
  {
    label: 'Founder & Designer',
    value: 'Ayush Chaudhary',
    detail: 'Principal Architect & Interior Designer · @ayushpatel1002',
  },
  {
    label: 'Studio Location',
    value: 'Shantigram, Ahmedabad',
    detail: 'Adani, Near Vaishnodevi Circle, Gujarat – 382501',
  },
  {
    label: 'Google Business Profile',
    value: '5.0 ★ · 32 Reviews',
    detail: 'Listed client rating on Google Business Profile',
  },
  {
    label: 'Studio Hours',
    value: '9:30 AM – 7:30 PM',
    detail: 'Direct: +91 8154017555 · info@shilljadesignstudio.com',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-interior',
    index: '01',
    title: 'Residential Interior Design',
    category: 'Core Studio Offering',
    description:
      'Complete interior architecture for residences and apartments—combining warm textures, custom storage, and calm spatial proportion.',
    deliverables: ['Design Consulting', 'Turnkey Execution', 'Custom Joinery'],
    image: STUDIO_ASSETS.sampadSlide5,
    hasTextOverlay: true,
    aspectRatio: '4/5',
  },
  {
    id: 'living-room-design',
    index: '02',
    title: 'Living Room Design',
    category: 'Studio Visualization & Execution',
    description:
      'Inviting living spaces featuring custom TV feature walls, integrated mandir niches, layered ceiling lighting, and bespoke seating layouts.',
    deliverables: ['TV & Feature Walls', 'Mandir Integration', 'Lighting Layouts'],
    image: STUDIO_ASSETS.renderLivingMandir,
    hasTextOverlay: true,
    aspectRatio: '16/9',
  },
  {
    id: 'bedroom-interior',
    index: '03',
    title: 'Bedroom Interior Design',
    category: 'Completed Studio Case Study',
    description:
      'Calm, contemporary bedrooms balancing comfort, tailored headboards, CNC-finished fluted wardrobes, and warm bedside illumination.',
    deliverables: ['Fluted Wardrobes', 'Upholstered Headboards', 'Material Detailing'],
    image: STUDIO_ASSETS.sampadSlide1,
    hasTextOverlay: true,
    aspectRatio: '4/5',
  },
  {
    id: 'modular-kitchen',
    index: '04',
    title: 'Modular Kitchen Design',
    category: 'Studio 3D Visualization',
    description:
      'Clean-lined modular kitchens with upper fluted cabinetry, peninsula breakfast counters, appliance integration, and warm task lighting.',
    deliverables: ['Breakfast Counters', 'Upper Storage', 'Ergonomic Worktops'],
    image: STUDIO_ASSETS.renderModularKitchen,
    hasTextOverlay: true,
    aspectRatio: '16/9',
  },
  {
    id: 'dining-area-design',
    index: '05',
    title: 'Dining Area Design',
    category: 'Configurable Offering',
    description:
      'Warm social dining zones integrated seamlessly with open living spaces, custom crockery storage, and statement pendant lighting.',
    deliverables: ['Dining Integration', 'Pendant Lighting', 'Circulation Flow'],
    image: IMAGES.diningApartment,
    aspectRatio: '4/3',
  },
  {
    id: 'office-commercial',
    index: '06',
    title: 'Office & Commercial Interiors',
    category: 'Configurable Offering',
    description:
      'Functional, refined workspaces, executive cabins, and client reception lounges crafted for clarity, acoustics, and brand presence.',
    deliverables: ['Executive Suites', 'Reception & Lounges', 'Acoustic Zoning'],
    image: IMAGES.luxuryOffice,
    aspectRatio: '4/3',
  },
  {
    id: 'space-planning',
    index: '07',
    title: 'Space Planning',
    category: 'Architectural Planning',
    description:
      'Thoughtful zoning, furniture circulation, and daylight optimization to make every square foot feel intuitive, open, and purposeful.',
    deliverables: ['2D Zoning Plans', 'Circulation Studies', 'Furniture Placement'],
    blueprintVariant: 'apartment',
    aspectRatio: '4/3',
  },
  {
    id: 'architectural-design',
    index: '08',
    title: 'Architectural Design',
    category: 'Architectural Practice',
    description:
      'Cohesive architectural concepts unifying structural massing, facade rhythm, indoor-outdoor transitions, and interior spatial flow.',
    deliverables: ['Architectural Concepts', 'Facade & Massing', 'Elevation Studies'],
    blueprintVariant: 'villa',
    aspectRatio: '4/3',
  },
  {
    id: '3d-visualization',
    index: '09',
    title: '3D Interior Visualization',
    category: 'Verified Studio Service',
    description:
      'Your ideas visualised with clarity and detail—previewing materials, textures, lighting moods, and room proportions before site work.',
    deliverables: ['Multi-Angle 3D Views', 'Lighting Previews', 'Material Boards'],
    image: STUDIO_ASSETS.renderWaveBedroom,
    hasTextOverlay: true,
    aspectRatio: '16/9',
  },
  {
    id: 'complete-solutions',
    index: '10',
    title: 'Complete Interior Design Solutions',
    category: 'Turnkey Interiors',
    description:
      'Design-led execution seamlessly managed from initial consulting and 3D visualisation through material curation and site transformation.',
    deliverables: ['Design Consulting', 'Turnkey Execution', '3D Visualisation'],
    image: STUDIO_ASSETS.sampadSlide4,
    hasTextOverlay: true,
    aspectRatio: '4/5',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All Projects',
  'Residential',
  'Living Room',
  'Bedroom',
  'Kitchen',
  'Commercial',
  'Architecture',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'sampad-primero-bedroom',
    title: 'Project Sampad Primero – Bedroom of Quiet Luxury',
    primaryCategory: 'Bedroom',
    categories: ['Bedroom', 'Residential'],
    statusLabel: 'Original Studio Project · 5-Slide Monograph',
    summary:
      'Original SHILLJA DESIGN STUDIO project presentation showcasing a calm, contemporary bedroom balancing comfort, CNC fluted wardrobe storage, and warm textured surfaces.',
    designConcept:
      'Clean architectural lines paired with customized PU wardrobe shutters, wooden laminate grid detailing, backlit mirror, and warm textured wall finishes.',
    materials: [
      'Customized CNC Shutter with PU Finish',
      'Wooden Laminate Grid Detailing',
      'Upholstered Fluted Headboard',
      'Textured Wall & Curtain Fabrics',
    ],
    image: STUDIO_ASSETS.sampadSlide1,
    imageAlt: 'Project Sampad Primero bedroom of quiet luxury by Shillja Design Studio',
    hasTextOverlay: true,
    aspectRatio: '4/5',
    galleryImages: [
      {
        src: STUDIO_ASSETS.sampadSlide1,
        alt: '01/05 – Project Sampad Primero: A Bedroom of Quiet Luxury',
        hasTextOverlay: true,
      },
      {
        src: STUDIO_ASSETS.sampadSlide2,
        alt: '02/05 – The Design: Balanced contemporary bedroom',
        hasTextOverlay: true,
      },
      {
        src: STUDIO_ASSETS.sampadSlide3,
        alt: '03/05 – The Wardrobe: Functional fluted storage design',
        hasTextOverlay: true,
      },
      {
        src: STUDIO_ASSETS.sampadSlide4,
        alt: '04/05 – The Details: Materials, textures and finishes',
        hasTextOverlay: true,
      },
      {
        src: STUDIO_ASSETS.sampadSlide5,
        alt: '05/05 – The Complete Space: Balanced blend of comfort and materials',
        hasTextOverlay: true,
      },
    ],
  },
  {
    id: 'satyam-skyline-wip',
    title: 'Satyam Skyline – Work in Progress',
    primaryCategory: 'Residential',
    categories: ['Residential', 'Architecture'],
    statusLabel: 'Original Studio Project · Site Transformation',
    summary:
      'Original SHILLJA DESIGN STUDIO on-site transformation update from Satyam Skyline—documenting the transition from existing site conditions to carpentry execution underway.',
    designConcept:
      'Full interior renovation restructuring wall finishes, false ceiling framing, and custom built-in carpentry.',
    materials: ['Custom Site Carpentry', 'Wall Re-Finishing', 'Electrical & Ceiling Framing'],
    image: STUDIO_ASSETS.satyamSkylineWip,
    imageAlt: 'Satyam Skyline work in progress interior renovation by Shillja Design Studio',
    hasTextOverlay: true,
    aspectRatio: '4/5',
  },
  {
    id: 'shillja-living-mandir-3d',
    title: 'Open Living, Mandir & Dining Visualization',
    primaryCategory: 'Living Room',
    categories: ['Living Room', 'Residential'],
    statusLabel: 'Original Studio 3D Renderings',
    summary:
      'Four-angle studio 3D visualization showcasing a marble-backed TV feature wall, arched wooden mandir niche, sectional lounge, and open dining area.',
    designConcept:
      'Unifies the mandir alcove, marble TV backdrop, and open-plan dining zone through warm oak cabinetry and concealed linear ceiling lighting.',
    materials: ['Bookmatched Marble Backdrop', 'Light Oak Veneer', 'Linear Cove Lighting'],
    image: STUDIO_ASSETS.renderLivingMandir,
    imageAlt: 'Shillja Design Studio 3D living room, mandir niche and dining views',
    hasTextOverlay: true,
    aspectRatio: '16/9',
  },
  {
    id: 'shillja-modular-kitchen-3d',
    title: 'Modular Kitchen & Breakfast Counter Visualization',
    primaryCategory: 'Kitchen',
    categories: ['Kitchen', 'Residential'],
    statusLabel: 'Original Studio 3D Renderings',
    summary:
      'Original 4-view studio 3D kitchen visualization featuring warm beige upper fluted cabinetry, black profile glass shutters, and a curved peninsula counter.',
    designConcept:
      'Integrates utility wash basin, open breakfast counter, and tall refrigerator housing seamlessly next to the main living hall.',
    materials: ['Fluted Beige Cabinetry', 'Tinted Glass Upper Cabinets', 'Dark Stone Countertop'],
    image: STUDIO_ASSETS.renderModularKitchen,
    imageAlt: 'Shillja Design Studio modular kitchen and breakfast counter 3D views',
    hasTextOverlay: true,
    aspectRatio: '16/9',
  },
  {
    id: 'shillja-wave-bedroom-3d',
    title: 'Sculpted Wave-Wall Bedroom & Wardrobe Visualization',
    primaryCategory: 'Bedroom',
    categories: ['Bedroom', 'Residential'],
    statusLabel: 'Original Studio 3D Renderings',
    summary:
      'Original 4-view master bedroom 3D visualization highlighting an arched sculpted wave headboard wall, upholstered low bed, and smoked-glass sliding wardrobe.',
    designConcept:
      'Soft organic wall relief lit with perimeter LED grazing balances the dark architectural contrast of the tinted-glass wardrobe.',
    materials: ['3D Wave Wall Relief', 'Smoked Glass Wardrobe', 'Upholstered Bed Frame'],
    image: STUDIO_ASSETS.renderWaveBedroom,
    imageAlt: 'Shillja Design Studio sculpted wave wall bedroom 3D views',
    hasTextOverlay: true,
    aspectRatio: '16/9',
  },
  {
    id: 'shillja-contemporary-suite-3d',
    title: 'Contemporary Living & Arch Wardrobe Visualization',
    primaryCategory: 'Living Room',
    categories: ['Living Room', 'Bedroom', 'Residential'],
    statusLabel: 'Original Studio 3D Renderings',
    summary:
      'Original 4-view residential visualization featuring fluted floating TV cabinetry, vertical timber slats, and an arched headboard bedroom suite with pendant mirror.',
    designConcept:
      'Clean curved cabinetry edges and warm timber fluting soften daily circulation paths between living and sleeping spaces.',
    materials: ['Curved Fluted TV Console', 'Vertical Wood Slats', 'Open Wardrobe & Oval Mirror'],
    image: STUDIO_ASSETS.renderLivingBedroom,
    imageAlt: 'Shillja Design Studio contemporary living room and bedroom 3D views',
    hasTextOverlay: true,
    aspectRatio: '16/9',
  },
  {
    id: 'shillja-mural-living-3d',
    title: 'Botanical Mural Living & Kitchenette Visualization',
    primaryCategory: 'Living Room',
    categories: ['Living Room', 'Kitchen', 'Residential'],
    statusLabel: 'Original Studio 3D Renderings',
    summary:
      'Original 4-view living room 3D study combining classic wall moulding with a monochrome botanical mural, floating TV unit, and compact mandir corner.',
    designConcept:
      'Frames an artistic monochrome wall mural with warm sconces and sheer floor-to-ceiling drapery.',
    materials: ['Wall Mouldings & Mural', 'Black Marble Coffee Table', 'Warm Neutral Drapery'],
    image: STUDIO_ASSETS.renderLivingKitchen,
    imageAlt: 'Shillja Design Studio botanical mural living room 3D views',
    hasTextOverlay: true,
    aspectRatio: '16/9',
  },
  {
    id: 'sample-commercial-atrium-study',
    title: 'Executive Office & Commercial Spatial Concept',
    primaryCategory: 'Commercial',
    categories: ['Commercial', 'Architecture'],
    statusLabel: 'Configurable Studio Showcase',
    summary:
      'Commercial interior concept pairing dark acoustic timber wall slats, an executive boardroom table, and bronze glass partitions.',
    designConcept:
      'Supports client meetings and executive focus with acoustic timber comfort and warm twilight illumination.',
    materials: ['Acoustic Timber Slats', 'Walnut Boardroom Table', 'Bronze Glass Partitions'],
    image: IMAGES.luxuryOffice,
    aspectRatio: '4/3',
    imageAlt: 'Conceptual executive office and commercial interior showcase',
  },
];

export const BEFORE_AFTER_PROJECTS: BeforeAfterProject[] = [
  {
    id: 'ba-sampad-primero',
    title: 'Project Sampad Primero – Site Execution to Completed Bedroom',
    spaceType: 'Genuine Studio Paired Comparison · Bedroom',
    description:
      'Direct comparison of Shillja Design Studio’s actual on-site carpentry & ceiling framing phase against the completed Project Sampad Primero bedroom.',
    isGenuineSitePair: true,
    beforeLabel: 'BEFORE · Site Carpentry & Ceiling Framing',
    afterLabel: 'AFTER · Project Sampad Primero Completed',
    beforeImage: STUDIO_ASSETS.sampadSiteExecution,
    beforeImageAlt: 'On-site raw plywood carpentry and ceiling framing for Project Sampad Primero',
    afterImage: STUDIO_ASSETS.sampadSlide5,
    afterImageAlt: 'Completed Project Sampad Primero bedroom by Shillja Design Studio',
    aspectRatio: '4/5',
  },
  {
    id: 'ba-sampad-detail',
    title: 'Project Sampad Primero – Bare Site to Quiet Luxury',
    spaceType: 'Genuine Studio Paired Comparison · Feature Wall & Wardrobe',
    description:
      'Inspect the progression from raw plywood backing and exposed electrical lines to the finished backlit mirror, fluted paneling, and warm plaster tones.',
    isGenuineSitePair: true,
    beforeLabel: 'BEFORE · Raw Site Stage',
    afterLabel: 'AFTER · Quiet Luxury Finish',
    beforeImage: STUDIO_ASSETS.sampadSiteExecution,
    beforeImageAlt: 'Raw carpentry site stage before finishing',
    afterImage: STUDIO_ASSETS.sampadSlide1,
    afterImageAlt: 'Project Sampad Primero quiet luxury finished view',
    aspectRatio: '4/5',
  },
  {
    id: 'ba-satyam-skyline',
    title: 'Satyam Skyline – Renovation Progress Overview',
    spaceType: 'Original Studio WIP Transformation Card',
    description:
      'Original SHILLJA DESIGN STUDIO renovation progress sheet illustrating the shift from existing room conditions to custom carpentry underway.',
    isGenuineSitePair: false,
    beforeLabel: 'BEFORE · Bare Shell Demo',
    afterLabel: 'WIP · Satyam Skyline Card',
    beforeVariant: 'bedroom-shell',
    afterImage: STUDIO_ASSETS.satyamSkylineWip,
    afterImageAlt: 'Satyam Skyline work in progress transformation card by Shillja Design Studio',
    aspectRatio: '4/5',
  },
  {
    id: 'ba-kitchen-concept',
    title: 'Modular Kitchen – Raw Utility Shell to 3D Concept',
    spaceType: 'Conceptual Demo Transformation',
    description:
      'Editable demo transformation comparing a bare utility layout against Shillja Design Studio’s modular kitchen & breakfast counter 3D concept.',
    isGenuineSitePair: false,
    beforeLabel: 'BEFORE · Bare Shell Demo',
    afterLabel: '3D CONCEPT · Shillja Kitchen',
    beforeVariant: 'kitchen-shell',
    afterImage: STUDIO_ASSETS.renderModularKitchen,
    afterImageAlt: 'Modular kitchen 3D concept by Shillja Design Studio',
    aspectRatio: '16/9',
  },
];

export const VISUALIZATION_CONCEPTS: VisualizationConcept[] = [
  {
    id: 'viz-living-mandir',
    title: 'Living Room, Marble TV Wall & Mandir Concept',
    category: 'Shillja 3D Visualization',
    conceptNote: '4-angle residential living & dining visualization',
    image: STUDIO_ASSETS.renderLivingMandir,
    imageAlt: 'Shillja Design Studio 3D visualization of living room, mandir and dining',
    aspectRatio: '16/9',
  },
  {
    id: 'viz-modular-kitchen',
    title: 'Modular Kitchen & Peninsula Counter',
    category: 'Shillja 3D Visualization',
    conceptNote: '4-angle kitchen cabinetry, chimney & breakfast bar study',
    image: STUDIO_ASSETS.renderModularKitchen,
    imageAlt: 'Shillja Design Studio 3D visualization of modular kitchen',
    aspectRatio: '16/9',
  },
  {
    id: 'viz-wave-bedroom',
    title: 'Wave-Textured Master Suite & Wardrobe',
    category: 'Shillja 3D Visualization',
    conceptNote: '4-angle backlit headboard relief & smoked glass wardrobe study',
    image: STUDIO_ASSETS.renderWaveBedroom,
    imageAlt: 'Shillja Design Studio 3D visualization of master bedroom',
    aspectRatio: '16/9',
  },
  {
    id: 'viz-living-bedroom',
    title: 'Fluted Living & Arched Bedroom Suite',
    category: 'Shillja 3D Visualization',
    conceptNote: '4-angle open living console & arched headboard bedroom study',
    image: STUDIO_ASSETS.renderLivingBedroom,
    imageAlt: 'Shillja Design Studio 3D visualization of contemporary living and bedroom',
    aspectRatio: '16/9',
  },
  {
    id: 'viz-mural-living',
    title: 'Mural Feature Living & Compact Kitchenette',
    category: 'Shillja 3D Visualization',
    conceptNote: '4-angle wall moulding, botanical mural & mandir corner study',
    image: STUDIO_ASSETS.renderLivingKitchen,
    imageAlt: 'Shillja Design Studio 3D visualization of botanical mural living room',
    aspectRatio: '16/9',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Initial Consultation',
    description:
      'Discuss your property, lifestyle requirements, spatial goals, and project scope with our studio in Ahmedabad or remotely.',
    cameraPreset: 'overview',
    lightingMood: 'golden',
  },
  {
    step: '02',
    title: 'Understanding Your Vision',
    description:
      'Explore aesthetic preferences, daily routines, functional priorities, and practical budget boundaries so every decision feels personal.',
    cameraPreset: 'plinth',
    lightingMood: 'golden',
  },
  {
    step: '03',
    title: 'Space Planning & Concept Development',
    description:
      'Develop thoughtful 2D furniture layouts, circulation paths, and cohesive spatial concepts tailored to your architecture.',
    cameraPreset: 'louvers',
    lightingMood: 'golden',
  },
  {
    step: '04',
    title: 'Design Visualization',
    description:
      'Review 3D interior perspectives and lighting studies so you can visualize proportions, volumes, and ambiance clearly before site work.',
    cameraPreset: 'louvers',
    lightingMood: 'evening',
  },
  {
    step: '05',
    title: 'Material & Finish Selection',
    description:
      'Select coordinated stone surfaces, timber veneers, laminates, fabrics, hardware, and lighting fixtures aligned with the design vision.',
    cameraPreset: 'plinth',
    lightingMood: 'evening',
  },
  {
    step: '06',
    title: 'Execution & Final Transformation',
    description:
      'Guide site execution, detail coordination, and finishing touches to bring your thoughtfully designed space to life.',
    cameraPreset: 'overview',
    lightingMood: 'golden',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    index: '01',
    title: 'Thoughtful Design Approach',
    description:
      'Every layout begins with careful attention to natural light, movement, and architectural proportion rather than surface decoration.',
    iconName: 'compass',
  },
  {
    index: '02',
    title: 'Personalized Spaces',
    description:
      'Interiors shaped around how you live, host, and work—reflecting your taste, daily habits, and long-term comfort.',
    iconName: 'userCheck',
  },
  {
    index: '03',
    title: 'Attention to Detail',
    description:
      'Clean joinery alignments, cohesive hardware finishes, and well-considered lighting layers that elevate everyday living.',
    iconName: 'layers',
  },
  {
    index: '04',
    title: 'Aesthetic & Functional Balance',
    description:
      'Harmonizing refined luxury materials with practical storage, durable surfaces, and effortless everyday usability.',
    iconName: 'scale',
  },
  {
    index: '05',
    title: 'Creative Design Concepts',
    description:
      'Fresh architectural perspectives and tailored spatial solutions crafted uniquely for each residence or commercial property.',
    iconName: 'sparkles',
  },
  {
    index: '06',
    title: 'Quality-Focused Presentation',
    description:
      'Clear drawings, realistic visualizations, and curated material palettes so every design decision feels confident and transparent.',
    iconName: 'award',
  },
];

export interface EditableReviewSlot {
  id: string;
  slotLabel: string;
  placeholderNote: string;
  projectTag: string;
}

export const EDITABLE_REVIEW_SLOTS: EditableReviewSlot[] = [
  {
    id: 'review-slot-1',
    slotLabel: 'Verified Google Review Slot 01',
    placeholderNote:
      'Editable review slot reserved for an approved client testimonial from SHILLJA DESIGN STUDIO’s 5.0-star Google Business Profile.',
    projectTag: 'Residential Interior · Ahmedabad',
  },
  {
    id: 'review-slot-2',
    slotLabel: 'Verified Google Review Slot 02',
    placeholderNote:
      'Editable review slot reserved for a verified homeowner or commercial client review supplied directly by the studio.',
    projectTag: 'Architecture & Interiors · Shantigram',
  },
  {
    id: 'review-slot-3',
    slotLabel: 'Verified Google Review Slot 03',
    placeholderNote:
      'Visitors can read all 32 authentic 5.0-star client reviews directly on the SHILLJA DESIGN STUDIO Google Business Profile.',
    projectTag: 'Google Business Profile · 5.0 ★',
  },
];

export interface FaqItem {
  id: string;
  index: string;
  category: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-services',
    index: '01',
    category: 'Scope of Work',
    question: 'What architectural and interior design services does SHILLJA DESIGN STUDIO offer?',
    answer:
      'SHILLJA DESIGN STUDIO provides complete residential and commercial interior design solutions—including space planning, architectural design, living room and bedroom interiors, modular kitchens, dining areas, office interiors, 3D interior visualization, design consulting, and turnkey execution.',
  },
  {
    id: 'faq-process',
    index: '02',
    category: 'Design Process',
    question: 'How does a project progress from initial consultation to site transformation?',
    answer:
      'Our structured six-stage workflow begins with an initial consultation and vision discovery, followed by 2D space planning and concept development, multi-angle 3D design visualization, coordinated material and finish selection, and guided site execution through to final styling and transformation.',
  },
  {
    id: 'faq-3d-visualization',
    index: '03',
    category: '3D Visualization',
    question: 'Can we preview rooms and materials in 3D before carpentry or site work starts?',
    answer:
      'Yes. We prepare multi-angle 3D interior visualizations and material finish studies prior to execution so you can clearly evaluate room proportions, TV feature walls, mandir niches, modular kitchen cabinetry, wardrobe shutters, and layered lighting moods with confidence.',
  },
  {
    id: 'faq-location-consult',
    index: '04',
    category: 'Consultations',
    question: 'Where is the studio located, and can we discuss projects in person or remotely?',
    answer:
      'Our studio is located at Adani, Near Vaishnodevi Circle, Shantigram, Ahmedabad, Gujarat – 382501, led by Founder & Designer Ayush Chaudhary. Initial consultations can be held at our Ahmedabad studio during business hours (9:30 AM – 7:30 PM) or arranged remotely.',
  },
  {
    id: 'faq-materials-execution',
    index: '05',
    category: 'Materials & Execution',
    question: 'What kind of detailing and site work is handled during interior execution?',
    answer:
      'As showcased in our project monographs and site transformations such as Project Sampad Primero and Satyam Skyline, our scope covers spatial layout, false ceiling and electrical framing coordination, custom carpentry, fluted woodwork, CNC PU shutters, and coordinated stone, veneer, laminate, and fabric finishes.',
  },
  {
    id: 'faq-enquire',
    index: '06',
    category: 'Getting Started',
    question: 'How can we book a consultation or share our property details with the studio?',
    answer:
      'You can call or message +91 8154017555 on WhatsApp, email info@shilljadesignstudio.com, or submit the Design Enquiry form below with your property location, space type, and approximate budget range to start a direct conversation with the studio.',
  },
];

