import { defineType, defineField } from 'sanity';

export const hero = defineType({
  name: 'hero',
  title: 'Hero Section',
  type: 'document',
  // Singleton — only one hero document exists
  fields: [
    defineField({
      name: 'eyebrowCross',
      title: 'Eyebrow Cross Color',
      description: 'The + symbol that floats above the headline (accent fuchsia by default)',
      type: 'string',
      options: {
        list: [
          { title: 'Fuchsia (default)', value: 'accent' },
          { title: 'White', value: 'white' },
          { title: 'Hidden', value: 'none' },
        ],
      },
      initialValue: 'accent',
    }),
    defineField({
      name: 'headlineLine1',
      title: 'Headline — Line 1',
      type: 'string',
      initialValue: 'Wear',
    }),
    defineField({
      name: 'headlineLine2',
      title: 'Headline — Line 2',
      type: 'string',
      initialValue: 'Purpose.',
    }),
    defineField({
      name: 'headlineLine3Prefix',
      title: 'Headline — Line 3 prefix',
      description: 'Plain text before the accent word (e.g. "Live ")',
      type: 'string',
      initialValue: 'Live ',
    }),
    defineField({
      name: 'headlineLine3Accent',
      title: 'Headline — Line 3 accent word',
      description: 'Rendered in fuchsia (e.g. "Rowman.")',
      type: 'string',
      initialValue: 'Rowman.',
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      description: 'Three short lines under the headline. Use line breaks.',
      type: 'text',
      rows: 3,
      initialValue: 'Consciously crafted.\nClinical materials.\nReal-world impact.',
    }),
    defineField({
      name: 'primaryCtaLabel',
      title: 'Primary Button Label',
      type: 'string',
      initialValue: 'Shop Collection',
    }),
    defineField({
      name: 'primaryCtaHref',
      title: 'Primary Button Link',
      type: 'string',
      initialValue: '#season',
    }),
    defineField({
      name: 'secondaryCtaLabel',
      title: 'Secondary Button Label',
      type: 'string',
      initialValue: 'Our Ethos',
    }),
    defineField({
      name: 'secondaryCtaHref',
      title: 'Secondary Button Link',
      type: 'string',
      initialValue: '#philosophy',
    }),
    defineField({
      name: 'campaignImage',
      title: 'Center Campaign Image',
      description: 'The editorial image in the middle of the hero. Fades into the background — no border.',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'campaignFileLabel',
      title: 'Campaign File Badge Text',
      type: 'string',
      initialValue: 'SS26 Campaign File',
    }),
    defineField({
      name: 'newDropProduct',
      title: 'New Drop — Product Reference',
      description: 'Shopify product handle to feature in the right hero card (e.g. "purpose-hoodie")',
      type: 'string',
    }),
    defineField({
      name: 'newDropTitle',
      title: 'New Drop — Card Title',
      type: 'string',
      initialValue: 'Purpose SS26',
    }),
    defineField({
      name: 'newDropDescription',
      title: 'New Drop — Description',
      type: 'string',
      initialValue: 'A new statement of intent.',
    }),
  ],
  preview: {
    select: {
      title: 'headlineLine1',
      subtitle: 'campaignFileLabel',
    },
    prepare({ title, subtitle }) {
      return { title: `Hero: ${title || 'Untitled'}`, subtitle };
    },
  },
});
