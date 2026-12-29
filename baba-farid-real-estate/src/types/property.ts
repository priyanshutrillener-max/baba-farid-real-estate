export type PageRoute = 'home' | 'properties' | 'details' | 'about' | 'contact';

export type PropertyCategory =
  | 'All'
  | 'Residential'
  | 'Independent Houses'
  | 'Plots'
  | 'Commercial';

export interface PropertySpec {
  label: string;
  value: string;
}

export interface FloorRoom {
  id: string;
  code: string;
  name: string;
  areaSqFt: number;
  areaGajj?: number;
  areaSqM: number;
  summary: string;
  x: number; // percentage on SVG plan
  y: number;
  w: number;
  h: number;
}

export interface PropertyItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<PropertyCategory, 'All'>;
  location: string;
  city: string;
  priceLabel: string;
  priceNumeric: number; // in Lakhs (sample data)
  priceNote: string;
  areaLabel: string;
  areaGajj: number;
  areaSqFt: number;
  bedrooms?: number;
  bathrooms?: number;
  facing: string;
  statusTag: string;
  isDemoData: true;
  heroImage: string;
  gallery: string[];
  description: string;
  highlights: string[];
  specs: PropertySpec[];
  videoChapters: {
    time: string;
    title: string;
    caption: string;
    image: string;
  }[];
  featured?: boolean;
  cardVariant: 'signature' | 'wide' | 'vertical';
}

export interface ResidenceWaypoint {
  id: string;
  index: string;
  code: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  areaSqM: string;
  areaGajj: string;
  areaSqFt: string;
  levelLabel: string;
  ceilingHeight: string;
  orientation: string;
  image: string;
  finishes: string[];
  cameraPos: [number, number, number];
  hotspots: {
    id: string;
    x: number; // percent
    y: number; // percent
    title: string;
    detail: string;
  }[];
}

export interface StackLevel {
  id: string;
  levelNumber: string;
  name: string;
  subtitle: string;
  areaSqFt: string;
  areaGajj: string;
  elevationY: number; // CSS/3D index
  accentColor: string;
  status: 'Sample Available' | 'Sample Showcase' | 'Sample Reserved';
  samplePrice: string;
  description: string;
  rooms: FloorRoom[];
  previewImage: string;
}
