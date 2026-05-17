import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01',
  useCdn: true, // use the CDN — much faster reads, free tier friendly
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  return builder.image(source);
}

// =============================================================================
// Queries
// =============================================================================

export const HERO_QUERY = `*[_type == "hero"][0]{
  ...,
  campaignImage
}`;

export const PHILOSOPHY_QUERY = `*[_type == "philosophy"][0]{
  ...,
  slides[]->
}`;

export const JOURNAL_LIST_QUERY = `*[_type == "journalEntry"] | order(publishedAt desc)[0...6]{
  _id, title, slug, excerpt, coverImage, publishedAt
}`;

export const PATIENT_FILES_QUERY = `*[_type == "patientFile"][0...8]{
  _id, caseNumber, title, description, images, collection
}`;

export const ESSENTIALS_QUERY = `*[_type == "essentialItem"] | order(order asc)[0...6]{
  _id, name, productHandle
}`;

export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0]`;

// One combined fetch for the home page
export async function getHomePageData() {
  const data = await sanityClient.fetch(
    `{
      "hero": *[_type == "hero"][0]{ ..., campaignImage },
      "philosophy": *[_type == "philosophy"][0]{ ..., slides[]-> },
      "journal": *[_type == "journalEntry"] | order(publishedAt desc)[0...3]{
        _id, title, slug, excerpt, coverImage, publishedAt
      },
      "patientFiles": *[_type == "patientFile"][0...4]{
        _id, caseNumber, title, images, collection
      },
      "essentials": *[_type == "essentialItem"] | order(order asc)[0...3]{
        _id, name, productHandle
      },
      "settings": *[_type == "siteSettings"][0]
    }`,
    {},
    { next: { revalidate: 60 } }
  );
  return data;
}

// =============================================================================
// Page-specific fetchers
// =============================================================================

export async function getPhilosophyPageData() {
  const data = await sanityClient.fetch(
    `{
      "page": *[_type == "philosophyPage"][0]{ ..., "sections": sections },
      "carousel": *[_type == "philosophy"][0]{ ..., slides[]-> },
      "settings": *[_type == "siteSettings"][0]
    }`,
    {},
    { next: { revalidate: 60 } }
  );
  return data;
}

export async function getEthosPageData() {
  const data = await sanityClient.fetch(
    `{
      "page": *[_type == "ethosPage"][0],
      "settings": *[_type == "siteSettings"][0]
    }`,
    {},
    { next: { revalidate: 60 } }
  );
  return data;
}
