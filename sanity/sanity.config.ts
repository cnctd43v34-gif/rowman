import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemas';

export default defineConfig({
  name: 'rowman',
  title: 'ROWMAN Studio',

  // Fill these in after creating your Sanity project at https://sanity.io/manage
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'REPLACE_WITH_YOUR_PROJECT_ID',
  dataset: 'production',

  plugins: [structureTool()],

  schema: {
    types: schemaTypes,
  },
});
