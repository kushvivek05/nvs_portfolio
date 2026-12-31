import { PrismaClient, Prisma } from "@prisma/client";
import { DEFAULT_THEMES } from "../src/config/themes";
import {
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TESTIMONIALS,
} from "../src/data/defaults";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding NVS Studio MySQL database...");

  // 1. Theme configurations
  for (const theme of DEFAULT_THEMES) {
    await prisma.themeConfig.upsert({
      where: { slug: theme.slug },
      update: {
        name: theme.name,
        description: theme.description,
        mode: theme.mode,
        tokens: theme.tokens as unknown as Prisma.InputJsonValue,
        isDefault: theme.isDefault,
        enabled: theme.enabled ?? true,
        displayOrder: theme.displayOrder,
      },
      create: {
        slug: theme.slug,
        name: theme.name,
        description: theme.description,
        mode: theme.mode,
        tokens: theme.tokens as unknown as Prisma.InputJsonValue,
        isDefault: theme.isDefault,
        enabled: theme.enabled ?? true,
        displayOrder: theme.displayOrder,
      },
    });
  }

  // 2. Site settings singleton
  await prisma.siteSetting.upsert({
    where: { id: 1 },
    update: {
      companyName: DEFAULT_SITE_SETTINGS.companyName,
      companySubtitle: DEFAULT_SITE_SETTINGS.companySubtitle,
      tagline: DEFAULT_SITE_SETTINGS.tagline,
      description: DEFAULT_SITE_SETTINGS.description,
    },
    create: {
      id: 1,
      companyName: DEFAULT_SITE_SETTINGS.companyName,
      companySubtitle: DEFAULT_SITE_SETTINGS.companySubtitle,
      tagline: DEFAULT_SITE_SETTINGS.tagline,
      description: DEFAULT_SITE_SETTINGS.description,
      email: DEFAULT_SITE_SETTINGS.email,
      location: DEFAULT_SITE_SETTINGS.location,
      availability: DEFAULT_SITE_SETTINGS.availability,
      responseSla: DEFAULT_SITE_SETTINGS.responseSla,
      activeThemeSlug: DEFAULT_SITE_SETTINGS.activeThemeSlug,
      allowThemeSwitch: DEFAULT_SITE_SETTINGS.allowThemeSwitch,
    },
  });

  // 3. Showcase projects
  for (const project of DEFAULT_PROJECTS) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {
        title: project.title,
        tagline: project.tagline,
        summary: project.summary,
        primaryCategory: project.primaryCategory,
        categories: project.categories as unknown as Prisma.InputJsonValue,
        year: project.year,
        timeline: project.timeline,
        client: project.client,
        featured: project.featured,
        published: project.published,
        displayOrder: project.displayOrder,
        coverImage: project.coverImage,
        highlightPills: project.highlightPills as unknown as Prisma.InputJsonValue,
        metrics: project.metrics as unknown as Prisma.InputJsonValue,
        techStack: project.techStack as unknown as Prisma.InputJsonValue,
        deliverables: project.deliverables as unknown as Prisma.InputJsonValue,
        challenge: project.challenge,
        solution: project.solution,
        architectureHighlights:
          project.architectureHighlights as unknown as Prisma.InputJsonValue,
        liveUrl: project.liveUrl ?? null,
        githubUrl: project.githubUrl ?? null,
      },
      create: {
        slug: project.slug,
        title: project.title,
        tagline: project.tagline,
        summary: project.summary,
        primaryCategory: project.primaryCategory,
        categories: project.categories as unknown as Prisma.InputJsonValue,
        year: project.year,
        timeline: project.timeline,
        client: project.client,
        featured: project.featured,
        published: project.published,
        displayOrder: project.displayOrder,
        coverImage: project.coverImage,
        highlightPills: project.highlightPills as unknown as Prisma.InputJsonValue,
        metrics: project.metrics as unknown as Prisma.InputJsonValue,
        techStack: project.techStack as unknown as Prisma.InputJsonValue,
        deliverables: project.deliverables as unknown as Prisma.InputJsonValue,
        challenge: project.challenge,
        solution: project.solution,
        architectureHighlights:
          project.architectureHighlights as unknown as Prisma.InputJsonValue,
        liveUrl: project.liveUrl ?? null,
        githubUrl: project.githubUrl ?? null,
      },
    });
  }

  // 4. Services
  for (const service of DEFAULT_SERVICES) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {
        title: service.title,
        description: service.description,
        icon: service.icon,
        deliverables: service.deliverables as unknown as Prisma.InputJsonValue,
        displayOrder: service.displayOrder,
        active: service.active,
      },
      create: {
        slug: service.slug,
        title: service.title,
        description: service.description,
        icon: service.icon,
        deliverables: service.deliverables as unknown as Prisma.InputJsonValue,
        displayOrder: service.displayOrder,
        active: service.active,
      },
    });
  }

  // 5. Testimonials (idempotent check by author + company)
  const existingTestimonials = await prisma.testimonial.findMany({
    select: { id: true, author: true, company: true },
  });
  for (const item of DEFAULT_TESTIMONIALS) {
    const match = existingTestimonials.find(
      (existing) => existing.author === item.author && existing.company === item.company
    );
    if (match) {
      await prisma.testimonial.update({
        where: { id: match.id },
        data: {
          role: item.role,
          quote: item.quote,
          outcome: item.outcome,
          displayOrder: item.displayOrder,
          published: item.published,
        },
      });
    } else {
      await prisma.testimonial.create({
        data: {
          author: item.author,
          role: item.role,
          company: item.company,
          quote: item.quote,
          outcome: item.outcome,
          displayOrder: item.displayOrder,
          published: item.published,
        },
      });
    }
  }

  const [themeCount, projectCount, serviceCount, testimonialCount] = await Promise.all([
    prisma.themeConfig.count(),
    prisma.project.count(),
    prisma.service.count(),
    prisma.testimonial.count(),
  ]);

  console.log(
    `Seed complete: ${themeCount} themes, 1 site_setting, ${projectCount} projects, ${serviceCount} services, ${testimonialCount} testimonials.`
  );
}

main()
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
