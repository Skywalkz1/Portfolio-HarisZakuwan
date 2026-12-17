export type RoleTrack = 'software-dev' | 'qa-testing' | 'ui-ux';

export type CertDomain = 'software-dev' | 'qa-testing' | 'ui-ux-cloud';

export type TechStackCategory =
  'Development' | 'QA & Testing' | 'UI/UX & Tooling';

export interface TechStackGroup {
  category: TechStackCategory;
  items: string[];
}

export interface WorkExperienceItem {
  role: string;
  organization: string;
  timeframe: string;
  highlights: string[];
  images?: string[];
  imageCaption?: string;
  imageAspect?: 'portrait' | 'landscape' | 'cert';
  imageFit?: 'cover' | 'contain';
  browserBar?: boolean;
  secondaryImages?: string[];
  secondaryImageCaption?: string;
  secondaryImageFit?: 'cover' | 'contain';
}

export interface ProfileData {
  name: string;
  headline: string;
  tagline: string;
  location: string;
  university: string;
  school: string;
  degree: string;
  expectedGraduation: string;
  cgpa?: string;
  availability: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumePath: string;
  resumeDownloadFilename: string;
  avatarPath?: string;
  badgeBackImagePath?: string;
  techStack: TechStackGroup[];
  experience?: WorkExperienceItem[];
  isPlaceholder?: boolean;
}

export interface ProjectItem {
  slug: string;
  title: string;
  summary: string;
  impactMetric: string;
  featured: boolean;
  timeframe: string;
  roles: RoleTrack[];
  techStack: string[];
  thumbnailPath?: string;
  screenshots?: string[];
  imageFit?: 'cover' | 'contain';
  links: {
    repo?: string;
    live?: string;
    figma?: string;
  };
  engineering: {
    architecture: string;
    highlights: string[];
  };
  qaEvidence: {
    strategy: string;
    coverageOrMetrics: string[];
    ciStatus?: string;
    bugOrEdgeCaseNotes: string;
  };
  uiuxArtifacts: {
    designGoal: string;
    wireframeOrFlowSummary: string;
    accessibilityNotes: string[];
  };
  isPlaceholder?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate?: string;
  credentialId?: string;
  domain: CertDomain;
  summary?: string;
  verifyUrl?: string;
  imagePath?: string;
  pdfPath?: string;
  skills: string[];
  isPlaceholder?: boolean;
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  timeframe: string;
  summary: string;
  responsibilities: string[];
  impactMetrics: string[];
  imagePath?: string;
  images?: string[];
  imageCaption?: string;
  isPlaceholder?: boolean;
}
