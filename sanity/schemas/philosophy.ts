import { defineType, defineField } from 'sanity';

export const philosophy = defineType({
  name: 'philosophy',
  title: 'Philosophy Section',
  type: 'document',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow Label',
      type: 'string',
      initialValue: 'ROWMAN Philosophy',
    }),
    defineField({
      name: 'dividerHeadlinePrefix',
      title: 'Divider Headline — Plain Prefix',
      type: 'string',
      initialValue: 'Fashion as ',
    }),
    defineField({
      name: 'dividerHeadlineAccent',
      title: 'Divider Headline — Fuchsia Word',
      type: 'string',
      initialValue: 'identity,',
    }),
    defineField({
      name: 'dividerHeadlineSuffix',
      title: 'Divider Headline — Suffix (new line)',
      type: 'string',
      initialValue: 'resilience, and ritual.',
    }),
    defineField({
      name: 'dividerBody',
      title: 'Divider Body Text',
      type: 'text',
      rows: 3,
      initialValue:
        'Every collection is designed as a patient file — documenting emotion, survival, purpose, and transformation.',
    }),
    defineField({
      name: 'carouselTitle',
      title: 'Carousel Section Title',
      type: 'string',
      initialValue: 'Philosophy & Ethos',
    }),
    defineField({
      name: 'slides',
      title: 'Carousel Slides',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'philosophySlide' }] }],
      validation: (Rule) => Rule.min(1).max(6),
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Philosophy Section' }),
  },
});
