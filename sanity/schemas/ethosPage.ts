import { defineType, defineField } from 'sanity';

export const ethosPage = defineType({
  name: 'ethosPage',
  title: 'Ethos Page',
  type: 'document',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow Label',
      type: 'string',
      initialValue: 'ROWMAN Ethos',
    }),
    defineField({
      name: 'titlePrefix',
      title: 'Title — Plain Prefix',
      type: 'string',
      initialValue: 'The code behind ',
    }),
    defineField({
      name: 'titleAccent',
      title: 'Title — Fuchsia Word',
      type: 'string',
      initialValue: 'the garment.',
    }),
    defineField({
      name: 'intro',
      title: 'Intro Paragraph',
      type: 'text',
      rows: 3,
      initialValue:
        'Conscious production. Genderless design. Symbolic details. Purposeful materials. Our principles shape every stitch.',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'principles',
      title: 'Principles',
      description: 'The core principles that define the brand',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'principle',
          fields: [
            { name: 'number', title: 'Number (e.g. "01")', type: 'string' },
            { name: 'title', title: 'Title', type: 'string' },
            { name: 'body', title: 'Body', type: 'text', rows: 3 },
          ],
          preview: { select: { title: 'title', subtitle: 'number' } },
        },
      ],
      initialValue: [
        {
          _key: 'p1',
          number: '01',
          title: 'Conscious Materials',
          body: 'Sourced with care. Made to last. Built with intent.',
        },
        {
          _key: 'p2',
          number: '02',
          title: 'Genderless Design',
          body: 'Garments exist for the wearer, not the category.',
        },
        {
          _key: 'p3',
          number: '03',
          title: 'Symbolic Code',
          body: 'Every detail carries meaning. Nothing is decorative.',
        },
        {
          _key: 'p4',
          number: '04',
          title: 'Movement Archive',
          body: 'Each collection is documented as a patient file.',
        },
      ],
    }),
    defineField({
      name: 'closingHeadline',
      title: 'Closing Headline',
      type: 'string',
      initialValue: 'Made with intention.',
    }),
    defineField({
      name: 'closingBody',
      title: 'Closing Body',
      type: 'text',
      rows: 3,
      initialValue: 'Every stitch documents survival.',
    }),
  ],
});
