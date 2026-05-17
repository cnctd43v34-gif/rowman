import { defineType, defineField } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'navCartLabel', title: 'Cart Label (e.g. "Cart")', type: 'string', initialValue: 'Cart' }),
    defineField({ name: 'navLoginLabel', title: 'Login Button Label', type: 'string', initialValue: 'Patient Login' }),
    defineField({
      name: 'seasonEyebrow',
      title: 'Season Drop Eyebrow',
      type: 'string',
      initialValue: 'Current Diagnosis',
    }),
    defineField({
      name: 'seasonTitle',
      title: 'Season Drop Title',
      type: 'string',
      initialValue: 'Season Drop',
    }),
    defineField({
      name: 'seasonDescription',
      title: 'Season Drop Description',
      type: 'text',
      rows: 2,
      initialValue:
        'Limited seasonal releases with campaign visuals, narrative, patient files, and product archive context.',
    }),
    defineField({
      name: 'joinHeadline',
      title: 'Join Section Headline',
      type: 'string',
      initialValue: 'Become a patient.',
    }),
    defineField({
      name: 'joinBody',
      title: 'Join Section Body',
      type: 'text',
      rows: 3,
      initialValue:
        'Create an account to access early drops, archived patient files, exclusive journal entries, and future collaborations.',
    }),
    defineField({
      name: 'footerSocialInstagram',
      title: 'Instagram URL',
      type: 'url',
    }),
    defineField({
      name: 'footerSocialTiktok',
      title: 'TikTok URL',
      type: 'url',
    }),
    defineField({
      name: 'footerSocialYoutube',
      title: 'YouTube URL',
      type: 'url',
    }),
    defineField({
      name: 'footerSocialPinterest',
      title: 'Pinterest URL',
      type: 'url',
    }),
    defineField({
      name: 'footerCopyright',
      title: 'Footer Copyright',
      type: 'string',
      initialValue: 'ROWMAN © 2026',
    }),
  ],
});
