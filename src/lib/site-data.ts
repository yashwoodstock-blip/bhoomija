import { getCollection } from 'astro:content';

export async function loadAllSiteData() {
  const [
    viewpoint,
    worldview,
    loveMoments,
    journeyParts,
    journeyItems,
    departures,
    comparisons,
    exclusions,
    sources,
    commentaries,
    characters,
    stories,
    keyQuestions,
    glossary,
  ] = await Promise.all([
    getCollection('viewpoint'),
    getCollection('worldview'),
    getCollection('loveMoments'),
    getCollection('journeyParts'),
    getCollection('journeyItems'),
    getCollection('departures'),
    getCollection('comparisons'),
    getCollection('exclusions'),
    getCollection('sources'),
    getCollection('commentaries'),
    getCollection('characters'),
    getCollection('stories'),
    getCollection('keyQuestions'),
    getCollection('glossary'),
  ]);

  return {
    viewpoint: viewpoint.map((e) => e.data).sort((a, b) => a.order - b.order),
    worldview: worldview.map((e) => e.data).sort((a, b) => a.order - b.order),
    loveMoments: loveMoments.map((e) => e.data).sort((a, b) => a.order - b.order),
    journeyParts: journeyParts.map((e) => e.data).sort((a, b) => a.order - b.order),
    journeyItems: journeyItems.map((e) => e.data).sort((a, b) => a.number - b.number),
    departures: departures.map((e) => e.data).sort((a, b) => a.order - b.order),
    comparisons: comparisons.map((e) => e.data).sort((a, b) => a.order - b.order),
    exclusions: exclusions.map((e) => e.data).sort((a, b) => a.order - b.order),
    sources: sources.map((e) => e.data).sort((a, b) => a.order - b.order),
    commentaries: commentaries.map((e) => e.data),
    characters: characters.map((e) => e.data).sort((a, b) => a.order - b.order),
    stories: stories.map((e) => e.data).sort((a, b) => a.order - b.order),
    keyQuestions: keyQuestions.map((e) => e.data).sort((a, b) => a.order - b.order),
    glossary: glossary.map((e) => e.data),
  };
}
