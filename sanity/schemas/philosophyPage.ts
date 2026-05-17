import { defineType, defineField } from 'sanity';

export const philosophyPage = defineType({
  name: 'philosophyPage',
  title: 'Philosophy Page',
  type: 'document',
  // Singleton — only one of these documents exists
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow Label',
      type: 'string',
      initialValue: 'ROWMAN Philosophy',
    }),
    defineField({
      name: 'titlePrefix',
      title: 'Title — Plain Prefix',
      type: 'string',
      initialValue: 'Clothes that ',
    }),
    defineField({
      name: 'titleAccent',
      title: 'Title — Fuchsia Word',
      type: 'string',
      initialValue: 'carry meaning.',
    }),
    defineField({
      name: 'intro',
      title: 'Intro Paragraph',
      type: 'text',
      rows: 3,
      initialValue:
        'ROWMAN exists at the intersection of fashion, spirituality, identity, and human resilience. Every collection is a patient file — documenting emotion, survival, purpose, and transformation.',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      description: 'Large image at the top of the page',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'sections',
      title: 'Body Sections',
      description: 'Multiple text blocks that make up the body of the page',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'section',
          fields: [
            { name: 'eyebrow', title: 'Eyebrow', type: 'string' },
            { name: 'title', title: 'Title', type: 'string' },
            { name: 'body', title: 'Body', type: 'text', rows: 4 },
            { name: 'image', title: 'Image (optional)', type: 'image', options: { hotspot: true } },
          ],
          preview: { select: { title: 'title', subtitle: 'eyebrow' } },
        },
      ],
    }),
    defineField({
      name: 'closingHeadline',
      title: 'Closing Headline',
      type: 'string',
      initialValue: 'Wear the change.',
    }),
    defineField({
      name: 'closingBody',
      title: 'Closing Body',
      type: 'text',
      rows: 3,
      initialValue:
        'Conscious materials. Symbolic code. Movement archive. ROWMAN is a wearable philosophy.',
    }),
  ],
});
