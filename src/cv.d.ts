export interface CV {
  basics: Basics;
  work: Array<Work>;
  volunteer: Array<Volunteer>;
  education: Array<Education>;
  awards: Array<Awards>;
  certificates: Array<Certificates>;
  publications: Array<Publications>;
  skills: Array<Skills>;
  languages: Array<Languages>;
  interests: Array<Interests>;
  references: Array<References>;
  projects: Array<Projects>;
}

interface Basics {
  name: string;
  /** The hero's bold lead-in; falls back to `label`. */
  headline?: string;
  /** Short job title: resume header, structured data, social image alt. */
  label: string;
  tagline?: string;
  /** Search and social preview: a title near 55 characters, a description near 150. */
  seo?: { title: string; description: string };
  image: string;
  email: string;
  phone: string;
  url: string;
  summary: string;
  /** Third-person summary for the resume; falls back to `summary`. */
  resumeSummary?: string;
  summaryHighlights?: Array<string>;
  aboutParagraphs?: Array<string>;
  resume?: string;
  toolkit?: Array<{ group: string; items: Array<string> }>;
  /** The stack shown first. `match` lists other keywords that count as evidence of it. */
  coreSkills?: Array<{ name: string; match?: Array<string> }>;
  location: Location;
  /** Shown on the resume only, beside the location. */
  workAuthorization?: string;
  profiles: Array<Profiles>;
}

interface Location {
  address: string;
  postalCode: string;
  city: string;
  countryCode: string;
  region: string;
}

interface Profiles {
  network: string;
  username: string;
  url: string;
}

interface Work {
  name: string;
  position: string;
  url: string;
  startDate: DateStr;
  endDate: DateStr | null;
  summary: string;
  highlights: Highlight;
  responsibilities?: Array<string>;
  achievements?: Array<string>;
  skills?: Array<string>;
  location?: string;
  location_type?: string;
  metric?: string;
  /** The metric as a full action sentence, for the resume's first bullet. */
  resumeLead?: string;
  /** Which highlights the resume prints, by position, when it should not
      simply take the first few (the site keeps showing them in order). */
  resumeHighlights?: Array<number>;
}

type DateStr = `${string}-${string}-${string}`;

interface Volunteer {
  organization: string;
  position: string;
  url: string;
  startDate: DateStr;
  endDate: DateStr;
  summary: string;
  highlights: Highlight;
}

interface Skills {
  name: string;
  level: string;
  keywords: Array<string>;
}

interface Awards {
  title: string;
  date: string;
  awarder: string;
  summary: string;
}

interface Certificates {
  name: string;
  date: DateStr;
  issuer: string;
  url: string;
}

interface Publications {
  name: string;
  publisher: string;
  releaseDate: DateStr;
  url: string;
  summary: string;
}

interface Education {
  institution: string;
  url: string;
  area: string;
  studyType: string;
  startDate: DateStr;
  endDate: DateStr;
  score: string;
  courses: Array<string>;
}

interface Languages {
  language: Language;
  fluency: string;
}

type Language =
  | "Spanish"
  | "English"
  | "German"
  | "France"
  | "Italian"
  | "Korean"
  | "Portuguese"
  | "Chinese"
  | "Arabic"
  | "Dutch"
  | "Finnish"
  | "Russian"
  | "Turkish"
  | "Hindi"
  | "Bengali"
  | string;

interface Projects {
  name: string;
  image?: string;
  imageAlt?: string;
  isActive: boolean;
  description: string;
  highlights: Highlight;
  url: string;
  github?: string;
  year?: string;
  madeAt?: string;
  keywords?: Array<string>;
  tier?: "lead" | "feature" | "more" | "hidden";
  title?: string;
  kind?: string;
  role?: string;
  /** Where an unfinished project stands, e.g. "In development". */
  status?: string;
  facts?: Array<string>;
  /** Request path through the system, outermost layer first. */
  architecture?: { layers: Array<string>; note?: string };
}

interface Interests {
  name: string;
  keywords: Array<string>;
}

interface References {
  name: string;
  reference: string;
}

type Highlight = Array<string>;
