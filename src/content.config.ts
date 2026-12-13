import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const BadgeSchema = z.enum(['canon', 'later', 'design', 'invented', 'comment']);
const CoreSchema = z.enum(['C1', 'C2', 'both', 'none']);
const WeightSchema = z.enum(['full', 'short', 'mention', 'jump']);

const CommentaryRefSchema = z.object({
  id: z.string().optional(),
  commentator: z.string(),
  work: z.string().optional(),
  note: z.string(),
});

export const collections = {
  viewpoint: defineCollection({
    loader: file('src/content/data/viewpoint.json'),
    schema: z.object({
      id: z.string(),
      order: z.number().int().min(1).max(12),
      title: z.string(),
      summary: z.string(),
      detail: z.array(z.string()).min(1),
      badges: z.array(BadgeSchema),
      relatedLinks: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    }),
  }),

  worldview: defineCollection({
    loader: file('src/content/data/worldview.json'),
    schema: z.object({
      id: z.string(),
      order: z.number().int().min(1).max(33),
      title: z.string(),
      summary: z.string(),
      detail: z.array(z.string()).min(1),
      sourceRef: z.string().optional(),
      badges: z.array(BadgeSchema),
      commentaries: z.array(CommentaryRefSchema).default([]),
      journeyIds: z.array(z.string()).default([]),
      loveIds: z.array(z.string()).default([]),
      departureIds: z.array(z.string()).default([]),
      characterIds: z.array(z.string()).default([]),
      keyQuestionSlugs: z.array(z.string()).default([]),
    }),
  }),

  loveMoments: defineCollection({
    loader: file('src/content/data/love-moments.json'),
    schema: z.object({
      id: z.string(),
      order: z.number().int().min(1).max(32),
      stage: z.enum(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I']),
      stageTitle: z.string(),
      title: z.string(),
      summary: z.string(),
      detail: z.array(z.string()).min(1),
      whatThisShows: z.string(),
      sourceRef: z.string(),
      badges: z.array(BadgeSchema),
      commentaries: z.array(CommentaryRefSchema).default([]),
      journeyIds: z.array(z.string()).default([]),
      worldviewIds: z.array(z.string()).default([]),
      characterIds: z.array(z.string()).default([]),
      departureIds: z.array(z.string()).default([]),
    }),
  }),

  journeyParts: defineCollection({
    loader: file('src/content/data/journey-parts.json'),
    schema: z.object({
      id: z.string(),
      order: z.number().int().min(1).max(7),
      numeral: z.string(),
      title: z.string(),
      subtitle: z.string().optional(),
      readingExperience: z.string(),
      coreNote: z.string().optional(),
    }),
  }),

  journeyItems: defineCollection({
    loader: file('src/content/data/journey-items.json'),
    schema: z.object({
      id: z.string(),
      number: z.number().int().min(1).max(63),
      partId: z.string(),
      title: z.string(),
      weight: WeightSchema,
      core: CoreSchema,
      summary: z.string(),
      detail: z.array(z.string()).default([]),
      sourceRef: z.string().optional(),
      badges: z.array(BadgeSchema),
      commentaries: z.array(CommentaryRefSchema).default([]),
      echoNote: z.string().optional(),
      worldviewIds: z.array(z.string()).default([]),
      loveIds: z.array(z.string()).default([]),
      departureIds: z.array(z.string()).default([]),
      storyIds: z.array(z.string()).default([]),
      characterIds: z.array(z.string()).default([]),
      keyQuestionSlugs: z.array(z.string()).default([]),
    }),
  }),

  departures: defineCollection({
    loader: file('src/content/data/departures.json'),
    schema: z.object({
      id: z.string(),
      order: z.number().int().min(1).max(45),
      theme: z.string(),
      departure: z.string(),
      reason: z.string(),
      badges: z.array(BadgeSchema),
      journeyIds: z.array(z.string()).default([]),
      keyQuestionSlugs: z.array(z.string()).default([]),
    }),
  }),

  comparisons: defineCollection({
    loader: file('src/content/data/comparisons.json'),
    schema: z.object({
      id: z.string(),
      order: z.number().int().min(1).max(22),
      event: z.string(),
      valmiki: z.string(),
      tulsidas: z.string(),
      kambanAdhyatma: z.string(),
      followed: z.string(),
      sourceFilterTags: z.array(z.enum(['valmiki', 'tulsidas', 'kamban-adhyatma', 'design'])),
      badges: z.array(BadgeSchema),
      journeyIds: z.array(z.string()).default([]),
      departureIds: z.array(z.string()).default([]),
      keyQuestionSlugs: z.array(z.string()).default([]),
    }),
  }),

  exclusions: defineCollection({
    loader: file('src/content/data/exclusions.json'),
    schema: z.object({
      id: z.string(),
      order: z.number().int().min(1).max(25),
      theme: z.string(),
      title: z.string(),
      statement: z.string(),
      reason: z.string(),
      relatedQuestionSlug: z.string().optional(),
    }),
  }),

  sources: defineCollection({
    loader: file('src/content/data/sources.json'),
    schema: z.object({
      id: z.string(),
      orderLabel: z.string(),
      order: z.number().int().min(1).max(17),
      name: z.string(),
      use: z.string(),
      group: z.enum(['Primary texts', 'Accepted later traditions', 'Commentary and scholarship', 'Secondary philosophical texts', 'Reference checks']),
      badges: z.array(BadgeSchema),
    }),
  }),

  commentaries: defineCollection({
    loader: file('src/content/data/commentaries.json'),
    schema: z.object({
      id: z.string(),
      status: z.enum(['used', 'excluded']),
      commentatorOrWork: z.string(),
      sceneOrTopic: z.string(),
      explanationOrConflict: z.string(),
      journeyIds: z.array(z.string()).default([]),
      worldviewIds: z.array(z.string()).default([]),
      loveIds: z.array(z.string()).default([]),
    }),
  }),

  characters: defineCollection({
    loader: file('src/content/data/characters.json'),
    schema: z.object({
      id: z.string(),
      order: z.number().int().min(1).max(15),
      names: z.string(),
      role: z.string(),
      notes: z.string(),
      group: z.enum(['At the centre', 'Mithila', 'Ayodhya', 'Forest and rivers', 'Lanka and allies']),
      badges: z.array(BadgeSchema),
      journeyIds: z.array(z.string()).default([]),
      keyQuestionSlugs: z.array(z.string()).default([]),
    }),
  }),

  stories: defineCollection({
    loader: file('src/content/data/stories.json'),
    schema: z.object({
      id: z.string(),
      order: z.number().int().min(1).max(8),
      title: z.string(),
      source: z.string(),
      weight: z.enum(['short', 'mention']),
      weightDescription: z.string(),
      journeyIds: z.array(z.string()),
      note: z.string(),
      badges: z.array(BadgeSchema),
    }),
  }),

  keyQuestions: defineCollection({
    loader: file('src/content/data/key-questions.json'),
    schema: z.object({
      id: z.string(),
      slug: z.string(),
      order: z.number().int().min(1).max(7),
      title: z.string(),
      question: z.string(),
      intro: z.string(),
      summary: z.string(),
      badges: z.array(BadgeSchema),
      sections: z.array(
        z.object({
          id: z.string(),
          heading: z.string(),
          paragraphs: z.array(z.string()),
          bullets: z.array(z.string()).default([]),
          badges: z.array(BadgeSchema).default([]),
          sourceRef: z.string().optional(),
        })
      ),
      journeyIds: z.array(z.string()).default([]),
      departureIds: z.array(z.string()).default([]),
    }),
  }),

  glossary: defineCollection({
    loader: file('src/content/data/glossary.json'),
    schema: z.object({
      id: z.string(),
      term: z.string(),
      meaning: z.string(),
      explanation: z.string(),
      category: z.enum(['Core concepts', 'Names and epithets', 'Texts and verse terms', 'Places and culture']),
      originNote: z.enum(['From the source document', 'Plain-English aid for newcomers']),
      relatedHref: z.string().optional(),
    }),
  }),
};
