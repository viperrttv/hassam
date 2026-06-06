import { PortfolioItem, ServiceItem, TimelineNode } from "./types";

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "dep-1",
    category: "Summit Capture",
    categoryLabel: "SUMMIT ARCHIVE",
    year: "2026",
    title: "Global Institutional Forum",
    payloadCount: 412,
    description: "Full visual telemetry of a 3-day corporate summit across multiple keynotes, executive panels, and closed-door delegation rooms.",
    location: "Hong Kong Convention Centre",
    client: "Global Economic Forum Association",
    imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "dep-2",
    category: "Summit Capture",
    categoryLabel: "CORPORATE FORUM",
    year: "2026",
    title: "GBA Innovation Summit",
    payloadCount: 580,
    description: "High-speed photographic asset extraction covering deep tech assemblies, venture panels, and institutional networking grids.",
    location: "Shenzhen Bay Tech Park",
    client: "GBA Technological Coalition",
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "dep-3",
    category: "Brand Activation",
    categoryLabel: "BRAND ACTIVATION",
    year: "2026",
    title: "Aura Luxury Brand Ingress",
    payloadCount: 220,
    description: "Multi-point precision visual extraction of luxury flagship launch events, bespoke media interactions, and private VIP previews.",
    location: "K11 Musea Penthouse",
    client: "Bespoke Aura Group",
    imageUrl: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "dep-4",
    category: "Institutional Archive",
    categoryLabel: "INSTITUTIONAL ARCHIVE",
    year: "2026",
    title: "Metropolitan Summit Gala",
    payloadCount: 305,
    description: "Secure high-fidelity archival files documenting diplomatic dinners, keynote ceremonies, and private corporate briefings.",
    location: "Grand Hyatt Hong Kong",
    client: "Metro Summit Directorate",
    imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2000&auto=format&fit=crop"
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "01",
    title: "Executive Event Capture",
    description: "Tactical high-speed photography for multi-track summits, corporate assemblies, and VIP panel environments.",
    tags: ["SILENT SHUTTER LOCK", "LOW-LIGHT CORRECTION"]
  },
  {
    id: "02",
    title: "Visual Telemetry & Archiving",
    description: "High-volume still image extraction and prompt organization metadata-tagged for immediate corporate distribution and global press networks.",
    tags: ["METADATA INGESTION", "IMMEDIATE PR PIPELINE"]
  },
  {
    id: "03",
    title: "Chromatic Batch Harmonization",
    description: "Advanced digital image color calibration and tone curve normalization to enforce 100% brand guideline security across all output platforms.",
    tags: ["CHROMATIC ACCURACY", "BATCH EDIT SYNC"]
  }
];

export const TIMELINE_NODES: TimelineNode[] = [
  {
    timeOffset: "T-120MIN",
    phaseName: "CALIBRATION",
    title: "On-Site Telemetry Configuration",
    description: "Arrival, physical lighting calibration, camera metadata sync, hardware redundancy configuration, and secure floor placement."
  },
  {
    timeOffset: "T-000MIN",
    phaseName: "ENGAGEMENT",
    title: "Live Frame Extraction",
    description: "Continuous, hyper-speed, silent capture of high-profile keynote deliveries, handshake milestones, panel intersections, and floor networks."
  },
  {
    timeOffset: "E+04HRS",
    phaseName: "PROCESSING",
    title: "Chromatic Alignment",
    description: "Ingestion of raw visual frames into secure local systems for strict brand-safe color-grading compliance and file verification."
  },
  {
    timeOffset: "E+48HRS",
    phaseName: "DEPLOYMENT",
    title: "Secure Cloud Handoff",
    description: "Final metadata-tagged photographic files compiled and pushed live onto the Secure Client Dock exactly on or ahead of delivery metrics."
  }
];
