import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { certificates } from '@/data/certificates';
import { leadership } from '@/data/leadership';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import {
  filterCertificates,
  filterProjects,
  getAllCertificates,
  getAllLeadership,
  getAllProjectSlugs,
  getAllProjects,
  getFeaturedProjects,
  getProfile,
  getProjectBySlug,
} from '@/lib/content';
import {
  certificateSchema,
  portfolioBundleSchema,
  profileSchema,
  projectSchema,
} from '@/lib/schemas';

const LOWERCASE_ASSET_RE = /^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*\.[a-z0-9]+$/;

describe('portfolio content bundle & Zod schema integrity', () => {
  it('validates the full portfolio bundle with 3-4 featured projects and unique IDs/slugs', () => {
    const result = portfolioBundleSchema.safeParse({
      profile,
      projects,
      certificates,
      leadership,
    });

    expect(result.success).toBe(true);

    const featuredCount = projects.filter((p) => p.featured).length;
    expect(featuredCount).toBeGreaterThanOrEqual(3);
    expect(featuredCount).toBeLessThanOrEqual(4);

    const slugs = new Set(projects.map((p) => p.slug));
    expect(slugs.size).toBe(projects.length);

    const certIds = new Set(certificates.map((c) => c.id));
    expect(certIds.size).toBe(certificates.length);

    const leadIds = new Set(leadership.map((l) => l.id));
    expect(leadIds.size).toBe(leadership.length);
  });

  it('allows optional metadata omission while strictly requiring qaEvidence and uiuxArtifacts', () => {
    const projectWithoutOptional = {
      ...projects[0],
      thumbnailPath: undefined,
      links: {},
      qaEvidence: {
        strategy: projects[0].qaEvidence.strategy,
        coverageOrMetrics: projects[0].qaEvidence.coverageOrMetrics,
        bugOrEdgeCaseNotes: projects[0].qaEvidence.bugOrEdgeCaseNotes,
      },
    };
    expect(projectSchema.safeParse(projectWithoutOptional).success).toBe(true);
    expect(
      certificateSchema.safeParse({
        ...certificates[0],
        issuedDate: undefined,
        credentialId: undefined,
        verifyUrl: undefined,
      }).success,
    ).toBe(true);

    const { qaEvidence: _qa, ...missingQa } = projects[0];
    void _qa;
    expect(projectSchema.safeParse(missingQa).success).toBe(false);

    const { uiuxArtifacts: _ux, ...missingUx } = projects[0];
    void _ux;
    expect(projectSchema.safeParse(missingUx).success).toBe(false);
  });
});

describe('URL protocol & PII safety guards', () => {
  it('rejects javascript:, http://, and # URLs as well as invalid emails', () => {
    expect(
      profileSchema.safeParse({ ...profile, email: 'not-an-email' }).success,
    ).toBe(false);
    expect(
      profileSchema.safeParse({
        ...profile,
        githubUrl: 'javascript:alert(1)',
      }).success,
    ).toBe(false);
    expect(
      projectSchema.safeParse({
        ...projects[0],
        links: { ...projects[0].links, repo: 'http://github.com/example' },
      }).success,
    ).toBe(false);
    expect(
      certificateSchema.safeParse({ ...certificates[0], verifyUrl: '#' })
        .success,
    ).toBe(false);
  });

  it('keeps candidate profile free of IC/matrix numbers and personal phone numbers', () => {
    const serialized = JSON.stringify({
      profile,
      projects,
      certificates,
      leadership,
    });

    expect(profile.location).toBe('Penang, Malaysia');
    expect(serialized).not.toMatch(/\b\d{6}-?\d{2}-?\d{4}\b/);
    expect(serialized).not.toMatch(/\b01\d[-\s]?\d{7,8}\b/);
    expect(serialized).not.toMatch(/\+?60\d{8,10}/);
  });
});

describe('public asset existence & placeholder PDF structure', () => {
  it('verifies every referenced public/ asset path is lowercase kebab-case and exists on disk', () => {
    const assetPaths = [
      getProfile().resumePath,
      getProfile().avatarPath,
      getProfile().badgeBackImagePath,
      ...(getProfile().experience?.flatMap((item) => [
        ...(item.images ?? []),
        ...(item.secondaryImages ?? []),
      ]) ?? []),
      ...getAllProjects().flatMap((project) => [
        project.thumbnailPath,
        ...(project.screenshots ?? []),
      ]),
      ...getAllCertificates().flatMap((cert) => [cert.imagePath, cert.pdfPath]),
      ...getAllLeadership().flatMap((item) => [
        item.imagePath,
        ...(item.images ?? []),
      ]),
    ].filter((path): path is string => Boolean(path));

    for (const assetPath of assetPaths) {
      expect(assetPath).toMatch(LOWERCASE_ASSET_RE);
      const diskPath = resolve(process.cwd(), 'public', assetPath.slice(1));
      expect(existsSync(diskPath)).toBe(true);
    }
  });

  it('verifies the configured public resume path is a valid non-trivial PDF 1.x document', () => {
    const pdfPath = resolve(
      process.cwd(),
      'public',
      profile.resumePath.slice(1),
    );
    expect(existsSync(pdfPath)).toBe(true);

    const stats = statSync(pdfPath);
    expect(stats.size).toBeGreaterThan(500);

    const raw = readFileSync(pdfPath, 'ascii');
    expect(raw.startsWith('%PDF-1.')).toBe(true);
    expect(raw.trimEnd().endsWith('%%EOF')).toBe(true);
  });
});

describe('content.ts pure selector determinism & immutability', () => {
  it('returns deterministic slices and safe empty/unknown fallbacks without mutating source arrays', () => {
    const featured = getFeaturedProjects();
    expect(featured.map((p) => p.slug)).toEqual(
      projects.filter((p) => p.featured).map((p) => p.slug),
    );

    const firstSlug = projects[0].slug;
    expect(getProjectBySlug(firstSlug)?.title).toBe(projects[0].title);
    expect(getProjectBySlug('non-existent-slug')).toBeUndefined();
    expect(getAllProjectSlugs()).toEqual(projects.map((p) => p.slug));

    const qaProjects = filterProjects({ role: 'qa-testing' });
    expect(qaProjects.length).toBeGreaterThan(0);
    expect(qaProjects.every((p) => p.roles.includes('qa-testing'))).toBe(true);
    expect(filterProjects({ tech: 'NonExistentTech' })).toEqual([]);
    expect(filterProjects({ role: 'all' })).toHaveLength(
      getAllProjects().length,
    );

    const qaCerts = filterCertificates('qa-testing');
    expect(qaCerts.length).toBeGreaterThan(0);
    expect(qaCerts.every((c) => c.domain === 'qa-testing')).toBe(true);
    expect(filterCertificates('all')).toHaveLength(getAllCertificates().length);

    expect(getAllLeadership()).toHaveLength(leadership.length);

    // Mutating returned copies must not leak back into subsequent selector calls
    const profileCopy = getProfile();
    profileCopy.techStack[0].items.push('MutatedTech');
    expect(getProfile().techStack[0].items).not.toContain('MutatedTech');

    featured[0].roles.push('ui-ux');
    featured[0].techStack.push('MutatedStack');
    expect(getFeaturedProjects()[0].techStack).not.toContain('MutatedStack');
  });
});

describe('CONTENT_GUIDE.md & bundle hygiene', () => {
  it('documents all 4 src/data/*.ts modules and the placeholder resume PDF in CONTENT_GUIDE.md', () => {
    const guidePath = resolve(process.cwd(), 'CONTENT_GUIDE.md');
    expect(existsSync(guidePath)).toBe(true);

    const guide = readFileSync(guidePath, 'utf8');
    expect(guide).toContain('src/data/profile.ts');
    expect(guide).toContain('src/data/projects.ts');
    expect(guide).toContain('src/data/certificates.ts');
    expect(guide).toContain('src/data/leadership.ts');
    expect(guide).toContain('public/resume/resume-haris-zakuwan.pdf');
  });

  it('keeps zod and node:fs out of runtime content, labels, layout, and route modules', () => {
    const runtimeFiles = [
      'src/lib/content.ts',
      'src/lib/labels.ts',
      'src/app/layout.tsx',
      'src/app/page.tsx',
      'src/app/projects/page.tsx',
      'src/app/certificates/page.tsx',
      'src/app/leadership/page.tsx',
      'src/components/layout/SiteHeader.tsx',
      'src/components/layout/SiteNav.tsx',
      'src/components/layout/SiteFooter.tsx',
      'src/components/shared/MediaFrame.tsx',
      'src/components/shared/WorkExperienceList.tsx',
    ];

    for (const relativePath of runtimeFiles) {
      const source = readFileSync(resolve(process.cwd(), relativePath), 'utf8');
      expect(source).not.toMatch(/from ['"]zod['"]/);
      expect(source).not.toMatch(/node:fs|from ['"]fs['"]/);
    }
  });
});
