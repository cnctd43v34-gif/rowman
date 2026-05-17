import { defineType, defineField } from 'sanity';

export const patientFile = defineType({
  name: 'patientFile',
  title: 'Patient File',
  type: 'document',
  fields: [
    defineField({ name: 'caseNumber', title: 'Case Number (e.g. "Case 001")', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      validation: (R) => R.min(1),
    }),
    defineField({
      name: 'collection',
      title: 'Collection (e.g. SS26)',
      type: 'string',
    }),
  ],
});
