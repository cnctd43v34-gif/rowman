import { defineType, defineField } from 'sanity';

export const philosophySlide = defineType({
  name: 'philosophySlide',
  title: 'Philosophy Slide',
  type: 'document',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow (e.g. "Slide 01 — Philosophy")', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'body', title: 'Body', type: 'text', rows: 3 }),
    defineField({ name: 'cardLabel', title: 'Floating Card Label', type: 'string', initialValue: 'Philosophy' }),
    defineField({ name: 'cardHeadline', title: 'Floating Card Headline', type: 'string', initialValue: 'Wear the change.' }),
    defineField({ name: 'cardBody', title: 'Floating Card Body', type: 'text', rows: 2 }),
  ],
});
