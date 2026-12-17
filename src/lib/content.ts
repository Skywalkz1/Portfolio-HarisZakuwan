import { certificates } from '@/data/certificates';
import { leadership } from '@/data/leadership';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import type {
  CertDomain,
  CertificateItem,
  LeadershipItem,
  ProfileData,
  ProjectItem,
  RoleTrack,
} from '@/types/portfolio';

export function getProfile(): ProfileData {
  return {
    ...profile,
    techStack: profile.techStack.map((group) => ({
      ...group,
      items: [...group.items],
    })),
    experience: profile.experience?.map((entry) => ({
      ...entry,
      highlights: [...entry.highlights],
      images: entry.images ? [...entry.images] : undefined,
      secondaryImages: entry.secondaryImages
        ? [...entry.secondaryImages]
        : undefined,
    })),
  };
}

export function getAllProjects(): ProjectItem[] {
  return projects.map((project) => ({
    ...project,
    roles: [...project.roles],
    techStack: [...project.techStack],
    screenshots: project.screenshots ? [...project.screenshots] : undefined,
    links: { ...project.links },
    engineering: {
      ...project.engineering,
      highlights: [...project.engineering.highlights],
    },
    qaEvidence: {
      ...project.qaEvidence,
      coverageOrMetrics: [...project.qaEvidence.coverageOrMetrics],
    },
    uiuxArtifacts: {
      ...project.uiuxArtifacts,
      accessibilityNotes: [...project.uiuxArtifacts.accessibilityNotes],
    },
  }));
}

export function getFeaturedProjects(): ProjectItem[] {
  return getAllProjects().filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return getAllProjects().find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}

export function filterProjects(options?: {
  role?: RoleTrack | 'all';
  tech?: string;
}): ProjectItem[] {
  const role = options?.role;
  const tech = options?.tech?.trim().toLowerCase();

  return getAllProjects().filter((project) => {
    if (role && role !== 'all' && !project.roles.includes(role)) {
      return false;
    }
    if (
      tech &&
      !project.techStack.some((item) => item.toLowerCase() === tech)
    ) {
      return false;
    }
    return true;
  });
}

export function getAllCertificates(): CertificateItem[] {
  return certificates.map((cert) => ({
    ...cert,
    skills: [...cert.skills],
  }));
}

export function filterCertificates(
  domain?: CertDomain | 'all',
): CertificateItem[] {
  if (!domain || domain === 'all') {
    return getAllCertificates();
  }
  return getAllCertificates().filter((cert) => cert.domain === domain);
}

export function getAllLeadership(): LeadershipItem[] {
  return leadership.map((item) => ({
    ...item,
    images: item.images ? [...item.images] : undefined,
    responsibilities: [...item.responsibilities],
    impactMetrics: [...item.impactMetrics],
  }));
}
