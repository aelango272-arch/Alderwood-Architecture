export type PageRoute = 'home' | 'about' | 'services' | 'faq' | 'contact';

export type ServiceDiscipline = 'all' | 'architecture' | 'adaptive-reuse' | 'interiors';

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  discipline: Exclude<ServiceDiscipline, 'all'>;
  disciplineLabel: string;
  typicalTimeline: string;
  summary: string;
  deliverables: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  location: string;
  year: string;
  sector: string;
  headlineMetric: string;
  summary: string;
  outcome: string;
  image: string;
  imageAlt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
}

export interface FaqItem {
  id: string;
  category: 'Process & Permitting' | 'Fees & Contracts' | 'Sustainability & Materials' | 'Project Delivery';
  question: string;
  answer: string;
  keywords: string[];
}

export interface OfficeLocation {
  city: string;
  address: string;
  suite: string;
  phone: string;
  email: string;
  hours: string;
}

export const SITE_IMAGES = {
  heroPavilion: '/src/assets/images/hero_alderwood_pavilion_1797489509339.jpg',
  adaptiveReuse: '/src/assets/images/service_adaptive_reuse_1797489508703.jpg',
  workplaceInterior: '/src/assets/images/service_workplace_interior_1797489510584.jpg',
  civicHub: '/src/assets/images/case_study_civic_hub_1797489510785.jpg',
  studioTeam: '/src/assets/images/about_studio_team_1797489512867.jpg',
} as const;

export const SERVICES: ServiceOffering[] = [
  {
    id: 'ground-up-commercial',
    number: '01',
    title: 'Ground-Up Commercial Architecture',
    discipline: 'architecture',
    disciplineLabel: 'Architecture',
    typicalTimeline: '16–28 weeks design & permitting',
    summary:
      'Full-scope architectural design for mass-timber offices, civic buildings, and mixed-use commercial hubs engineered for long-term operational efficiency.',
    deliverables: [
      'Zoning feasibility & massing studies',
      'Schematic design through construction documents',
      'BIM Level 350 structural & MEP coordination',
      'Municipal permit expediting & bidding support',
    ],
    image: SITE_IMAGES.civicHub,
    imageAlt: 'Mass-timber commercial building with cantilevered steel and glass canopy',
    featured: true,
  },
  {
    id: 'adaptive-reuse-retrofit',
    number: '02',
    title: 'Historic Warehouse & Adaptive Reuse',
    discipline: 'adaptive-reuse',
    disciplineLabel: 'Adaptive Reuse',
    typicalTimeline: '14–24 weeks design & permitting',
    summary:
      'Structural retrofits and daylighting transformations that convert unreinforced masonry warehouses and industrial shells into code-compliant commercial headquarters.',
    deliverables: [
      'Existing condition laser scanning (LiDAR)',
      'Seismic upgrade & heavy-timber restoration specs',
      'Clerestory & envelope thermal performance upgrades',
      'Historic preservation board review packages',
    ],
    image: SITE_IMAGES.adaptiveReuse,
    imageAlt: 'Restored brick warehouse interior with exposed Douglas fir trusses and steel mezzanine',
    featured: true,
  },
  {
    id: 'workplace-interiors',
    number: '03',
    title: 'Acoustic Workplace & Tenant Interiors',
    discipline: 'interiors',
    disciplineLabel: 'Interiors',
    typicalTimeline: '8–14 weeks design & permitting',
    summary:
      'Calm, sound-attenuated office environments built around natural oak finishes, zoned acoustic glazing, and adaptable team neighborhoods.',
    deliverables: [
      'Headcount capacity & circulation planning',
      'STC-48+ acoustic partition & ceiling detailing',
      'Custom millwork, lighting, and FF&E schedules',
      'Landlord work-letter & tenant improvement coordination',
    ],
    image: SITE_IMAGES.workplaceInterior,
    imageAlt: 'Modern workplace interior with white oak acoustic slat ceiling and glass conference rooms',
    featured: true,
  },
  {
    id: 'feasibility-entitlement',
    number: '04',
    title: 'Site Feasibility & Code Advisory',
    discipline: 'architecture',
    disciplineLabel: 'Architecture',
    typicalTimeline: '3–6 weeks',
    summary:
      'Pre-acquisition architectural due diligence that surfaces zoning envelope limits, FAR bonuses, utility constraints, and realistic construction cost bands before closing.',
    deliverables: [
      'Parcel envelope & setback capacity model',
      'Preliminary building code & egress audit',
      'Phased capital budget & schedule roadmap',
    ],
  },
  {
    id: 'seismic-envelope-renewal',
    number: '05',
    title: 'Building Envelope & Energy Decarbonization',
    discipline: 'adaptive-reuse',
    disciplineLabel: 'Adaptive Reuse',
    typicalTimeline: '10–16 weeks',
    summary:
      'Targeted facade re-cladding, triple-pane curtain wall replacements, and all-electric HVAC integration designed to cut operational energy demand.',
    deliverables: [
      'Whole-building energy & daylight modeling',
      'Thermal bridge & air-barrier detailing',
      'Utility incentive & tax-credit documentation',
    ],
  },
  {
    id: 'executive-hospitality-suites',
    number: '06',
    title: 'Client Briefing Centers & Retail Flagships',
    discipline: 'interiors',
    disciplineLabel: 'Interiors',
    typicalTimeline: '10–16 weeks',
    summary:
      'High-craft customer-facing environments combining stone, timber, and integrated audiovisual architecture for executive briefing centers and showrooms.',
    deliverables: [
      'Spatial narrative & visitor arrival sequence',
      'Custom stone, steel, and timber fabrication drawings',
      'Integrated acoustic & AV concealment details',
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'bellingham-civic-hub',
    title: 'Cascadia Civic Innovation Center',
    location: 'Bellingham, WA',
    year: '2025',
    sector: 'Mass Timber Commercial',
    headlineMetric: '38% lower embodied carbon vs. steel baseline',
    summary:
      'A 48,000 sq ft regional workforce and civic hub constructed with regional cross-laminated timber and a cantilevered weather canopy.',
    outcome: 'Delivered 3 weeks ahead of schedule within 1.4% of schematic GMP budget.',
    image: SITE_IMAGES.civicHub,
    imageAlt: 'Cascadia Civic Innovation Center exterior timber structure and stone plaza',
  },
  {
    id: 'ballard-foundry-hq',
    title: 'Ballard Marine Foundry Adaptive Reuse',
    location: 'Seattle, WA',
    year: '2024',
    sector: 'Adaptive Reuse',
    headlineMetric: '+11,400 sq ft added via suspended steel mezzanine',
    summary:
      'Converted a 1928 brick foundry into an engineering headquarters while preserving original Douglas fir bowstring trusses.',
    outcome: 'Reduced annual heating and cooling energy intensity by 54% post-occupancy.',
    image: SITE_IMAGES.adaptiveReuse,
    imageAlt: 'Ballard Marine Foundry restored brick and timber office interior',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'claire-halvorsen',
    name: 'Claire Halvorsen, AIA',
    role: 'Founding Principal, Architecture',
    credentials: 'NCARB · LEED AP BD+C',
    bio: 'Eighteen years leading commercial mass-timber and civic projects across Washington and Oregon. Former project architect on public transit and higher-education campuses.',
  },
  {
    id: 'david-okonkwo',
    name: 'David Okonkwo, PE, SE',
    role: 'Principal, Structural & Adaptive Reuse',
    credentials: 'SE · Seismic Retrofit Specialist',
    bio: 'Specializes in non-invasive seismic strengthening and steel-to-timber hybrid retrofits for century-old unreinforced masonry commercial stock.',
  },
  {
    id: 'maya-takahashi',
    name: 'Maya Takahashi, IIDA',
    role: 'Director of Workplace Interiors',
    credentials: 'WELL AP · Acoustic Design Lead',
    bio: 'Directs tenant build-outs, acoustic modeling, and custom architectural millwork programs for technology, engineering, and healthcare headquarters.',
  },
  {
    id: 'lucas-brennan',
    name: 'Lucas Brennan, RA',
    role: 'Senior Associate, Permitting & Delivery',
    credentials: 'CSI CDT · BIM Coordinator',
    bio: 'Oversees municipal land-use reviews, constructability audits, and construction administration across active jobsites in Seattle and Portland.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-timeline',
    category: 'Process & Permitting',
    question: 'How long does a typical commercial design and permitting cycle take?',
    answer:
      'Tenant interior build-outs typically require 8 to 14 weeks from initial programming to permit-ready construction documents. Ground-up buildings and major adaptive reuse retrofits run 16 to 28 weeks depending on municipal design-review thresholds and structural scope.',
    keywords: ['timeline', 'schedule', 'weeks', 'permit', 'permitting', 'duration'],
  },
  {
    id: 'faq-pre-lease',
    category: 'Process & Permitting',
    question: 'Should we engage an architect before signing a commercial lease or purchasing a building?',
    answer:
      'Yes. A 3-to-4-week pre-lease or pre-acquisition feasibility study uncovers ceiling height limits, egress deficiencies, ADA upgrade triggers, and HVAC capacity gaps before you commit capital or negotiate tenant improvement allowances.',
    keywords: ['lease', 'purchase', 'feasibility', 'due diligence', 'building', 'zoning'],
  },
  {
    id: 'faq-fees',
    category: 'Fees & Contracts',
    question: 'How does Alderwood structure architectural and engineering fees?',
    answer:
      'Feasibility studies are billed as fixed-fee engagements. Full-service architectural projects are structured either as a fixed fee per phase (Schematic, Design Development, Construction Documents, Construction Administration) or a transparent percentage of construction cost with clearly defined deliverables.',
    keywords: ['fee', 'pricing', 'cost', 'contract', 'fixed', 'percentage', 'budget'],
  },
  {
    id: 'faq-consultants',
    category: 'Fees & Contracts',
    question: 'Are structural, MEP, and acoustic engineers included in your proposal?',
    answer:
      'Yes. Rather than leaving you to coordinate five separate contracts, we assemble and manage the full consulting team—including structural, mechanical, electrical, plumbing, and acoustic specialists—under a single unified design agreement.',
    keywords: ['consultants', 'structural', 'mep', 'engineering', 'contract', 'proposal'],
  },
  {
    id: 'faq-mass-timber',
    category: 'Sustainability & Materials',
    question: 'Does mass-timber construction cost significantly more than steel or concrete?',
    answer:
      'When evaluated on total installed cost, cross-laminated timber frequently reaches cost parity with steel-frame buildings of 3 to 6 stories because prefabricated panels shorten erection schedules by 4 to 8 weeks and eliminate secondary ceiling finishes.',
    keywords: ['mass timber', 'wood', 'clt', 'cost', 'steel', 'sustainability', 'carbon'],
  },
  {
    id: 'faq-leed-well',
    category: 'Sustainability & Materials',
    question: 'Do we need formal LEED certification to hit energy-efficiency goals?',
    answer:
      'No. While we administer formal LEED Gold, Platinum, and WELL certifications when required by lenders or civic mandates, many private commercial clients adopt our internal high-performance envelope and all-electric specification baseline without paying third-party registration fees.',
    keywords: ['leed', 'well', 'energy', 'certification', 'net zero', 'decarbonization'],
  },
  {
    id: 'faq-contractor',
    category: 'Project Delivery',
    question: 'Can you work with our preferred general contractor early in the design phase?',
    answer:
      'We encourage early contractor involvement (CM/GC or negotiated bid). Having a builder price our schematic and design-development packages in real time prevents value-engineering surprises after permits are issued.',
    keywords: ['contractor', 'builder', 'bid', 'gmp', 'construction', 'cost control'],
  },
  {
    id: 'faq-construction-admin',
    category: 'Project Delivery',
    question: 'What happens once construction begins on site?',
    answer:
      'Our project architect attends bi-weekly owner-architect-contractor (OAC) site walks, reviews shop drawings and material submittals within 5 business days, resolves field RFIs, and certifies contractor pay applications through substantial completion.',
    keywords: ['construction', 'site', 'rfi', 'submittals', 'administration', 'oac'],
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    city: 'Seattle Studio',
    address: '418 Western Avenue',
    suite: 'Suite 300, Seattle, WA 98104',
    phone: '(206) 555-0148',
    email: 'seattle@alderwoodarch.example',
    hours: 'Mon–Fri, 8:30 AM – 5:30 PM PT',
  },
  {
    city: 'Portland Studio',
    address: '912 NW Flanders Street',
    suite: 'Floor 2, Portland, OR 97209',
    phone: '(503) 555-0192',
    email: 'portland@alderwoodarch.example',
    hours: 'Mon–Fri, 8:30 AM – 5:30 PM PT',
  },
];
