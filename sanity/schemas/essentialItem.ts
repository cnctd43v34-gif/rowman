import { defineType, defineField } from 'sanity';

export const essentialItem = defineType({
  name: 'essentialItem',
  title: 'Essential Item',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (R) => R.required() }),
    defineField({
      name: 'productHandle',
      title: 'Shopify Product Handle (optional)',
      description: 'If this maps to a Shopify product, link it here',
      type: 'string',
    }),
    defineField({ name: 'order', title: 'Sort Order', type: 'number', initialValue: 0 }),
  ],
  orderings: [
    { title: 'Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
});
