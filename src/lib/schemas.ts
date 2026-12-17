import { z } from 'zod';

const httpsUrlSchema = z.url({ protocol: /^https$/ });

const publicAssetPathSchema = z
  .string()
  .regex(/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*\.[a-z0-9]+$/, {
    error:
      'Public asset paths must start with / and use strictly lowercase kebab-case filenames.',
  });

const nonEmptyString = z.string().trim().min(1);

export const roleTrackSchema = z.enum(['software-dev', 'qa-testing', 'ui-ux']);

export const certDomainSchema = z.enum([
  'software-dev',
  'qa-testing',
  'ui-ux-cloud',
]);

export const techStackGroupSchema = z.object({
  category: z.enum(['Development', 'QA & Testing', 'UI/UX & Tooling']),
  items: z.array(nonEmptyString).min(1),
});

export const workExperienceSchema = z.object({
  role: nonEmptyString,
  organization: nonEmptyString,
  timeframe: nonEmptyString,
  highlights: z.array(nonEmptyString).min(1),
  images: z.array(publicAssetPathSchema).optional(),
  imageCaption: nonEmptyString.optional(),
  imageAspect: z.enum(['portrait', 'landscape', 'cert']).optional(),
  imageFit: z.enum(['cover', 'contain']).optional(),
  browserBar: z.boolean().optional(),
  secondaryImages: z.array(publicAssetPathSchema).optional(),
  secondaryImageCaption: nonEmptyString.optional(),
  secondaryImageFit: z.enum(['cover', 'contain']).optional(),
});

export const profileSchema = z.object({
  name: nonEmptyString,
  headline: nonEmptyString,
  tagline: nonEmptyString,
  location: nonEmptyString,
  university: nonEmptyString,
  school: nonEmptyString,
  degree: nonEmptyString,
  expectedGraduation: nonEmptyString,
  cgpa: nonEmptyString.optional(),
  availability: nonEmptyString,
  email: z.email(),
  githubUrl: httpsUrlSchema,
  linkedinUrl: httpsUrlSchema,
  resumePath: publicAssetPathSchema,
  resumeDownloadFilename: z.string().regex(/^[A-Za-z0-9_-]+\.pdf$/),
  avatarPath: publicAssetPathSchema.optional(),
  badgeBackImagePath: publicAssetPathSchema.optional(),
  techStack: z
    .array(techStackGroupSchema)
    .length(3)
    .refine(
      (groups) => {
        const categories = new Set(groups.map((g) => g.category));
        return (
          categories.has('Development') &&
          categories.has('QA & Testing') &&
          categories.has('UI/UX & Tooling')
        );
      },
      {
        error:
          'techStack must cover Development, QA & Testing, and UI/UX & Tooling.',
      },
    ),
  experience: z.array(workExperienceSchema).optional(),
  isPlaceholder: z.boolean().optional(),
});

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: nonEmptyString,
  summary: nonEmptyString,
  impactMetric: nonEmptyString,
  featured: z.boolean(),
  timeframe: nonEmptyString,
  roles: z.array(roleTrackSchema).min(1),
  techStack: z.array(nonEmptyString).min(1),
  thumbnailPath: publicAssetPathSchema.optional(),
  screenshots: z.array(publicAssetPathSchema).optional(),
  imageFit: z.enum(['cover', 'contain']).optional(),
  links: z.object({
    repo: httpsUrlSchema.optional(),
    live: httpsUrlSchema.optional(),
    figma: httpsUrlSchema.optional(),
  }),
  engineering: z.object({
    architecture: nonEmptyString,
    highlights: z.array(nonEmptyString).min(1),
  }),
  qaEvidence: z.object({
    strategy: nonEmptyString,
    coverageOrMetrics: z.array(nonEmptyString).min(1),
    ciStatus: nonEmptyString.optional(),
    bugOrEdgeCaseNotes: nonEmptyString,
  }),
  uiuxArtifacts: z.object({
    designGoal: nonEmptyString,
    wireframeOrFlowSummary: nonEmptyString,
    accessibilityNotes: z.array(nonEmptyString).min(1),
  }),
  isPlaceholder: z.boolean().optional(),
});

export const certificateSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: nonEmptyString,
  issuer: nonEmptyString,
  issuedDate: nonEmptyString.optional(),
  credentialId: nonEmptyString.optional(),
  domain: certDomainSchema,
  summary: nonEmptyString.optional(),
  verifyUrl: httpsUrlSchema.optional(),
  imagePath: publicAssetPathSchema.optional(),
  pdfPath: publicAssetPathSchema.optional(),
  skills: z.array(nonEmptyString).min(1),
  isPlaceholder: z.boolean().optional(),
});

export const leadershipSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  role: nonEmptyString,
  organization: nonEmptyString,
  timeframe: nonEmptyString,
  summary: nonEmptyString,
  responsibilities: z.array(nonEmptyString).min(1),
  impactMetrics: z.array(nonEmptyString).min(1),
  imagePath: publicAssetPathSchema.optional(),
  images: z.array(publicAssetPathSchema).optional(),
  imageCaption: nonEmptyString.optional(),
  isPlaceholder: z.boolean().optional(),
});

function findDuplicates(values: string[]): string[] {
  const seen = new Set<string>();
  const duplicates: string[] = [];
  for (const value of values) {
    if (seen.has(value)) {
      duplicates.push(value);
    } else {
      seen.add(value);
    }
  }
  return duplicates;
}

export const portfolioBundleSchema = z
  .object({
    profile: profileSchema,
    projects: z.array(projectSchema).min(3),
    certificates: z.array(certificateSchema).min(1),
    leadership: z.array(leadershipSchema).min(1),
  })
  .superRefine((bundle, ctx) => {
    const featuredCount = bundle.projects.filter((p) => p.featured).length;
    if (featuredCount < 3 || featuredCount > 4) {
      ctx.addIssue({
        code: 'custom',
        path: ['projects'],
        message: `Expected 3 to 4 featured projects, received ${featuredCount}.`,
      });
    }

    const dupSlugs = findDuplicates(bundle.projects.map((p) => p.slug));
    if (dupSlugs.length > 0) {
      ctx.addIssue({
        code: 'custom',
        path: ['projects'],
        message: `Duplicate project slugs found: ${dupSlugs.join(', ')}.`,
      });
    }

    const dupCertIds = findDuplicates(bundle.certificates.map((c) => c.id));
    if (dupCertIds.length > 0) {
      ctx.addIssue({
        code: 'custom',
        path: ['certificates'],
        message: `Duplicate certificate IDs found: ${dupCertIds.join(', ')}.`,
      });
    }

    const dupLeadIds = findDuplicates(bundle.leadership.map((l) => l.id));
    if (dupLeadIds.length > 0) {
      ctx.addIssue({
        code: 'custom',
        path: ['leadership'],
        message: `Duplicate leadership IDs found: ${dupLeadIds.join(', ')}.`,
      });
    }
  });
