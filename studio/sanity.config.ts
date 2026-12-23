import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { esESLocale } from '@sanity/locale-es-es';
import { schemaTypes } from './schemas';
import { deskStructure } from './deskStructure';

const singletonTypes = new Set(['siteSettings']);
const singletonActions = new Set(['publish', 'discardChanges', 'restore']);

const viteEnv = import.meta.env;
const nodeEnv = typeof process !== 'undefined' ? process.env : undefined;

const projectId =
  viteEnv?.SANITY_STUDIO_PROJECT_ID || nodeEnv?.SANITY_STUDIO_PROJECT_ID || 'mpms-local';
const dataset = viteEnv?.SANITY_STUDIO_DATASET || nodeEnv?.SANITY_STUDIO_DATASET || 'production';

export default defineConfig({
  name: 'mpms-studio',
  title: 'Panel MPMS — Multisoluciones Plafones y Muros del Sur',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: deskStructure,
    }),
    visionTool(),
    esESLocale(),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => [
      ...templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
      {
        id: 'product-by-category',
        title: 'Producto en esta categoría',
        schemaType: 'product',
        parameters: [{ name: 'categoryId', type: 'string' }],
        value: ({ categoryId }: { categoryId: string }) => ({
          isActive: true,
          category: {
            _type: 'reference',
            _ref: categoryId,
          },
        }),
      },
    ],
  },
  document: {
    actions: (input, context) =>
      singletonTypes.has(context.schemaType)
        ? input.filter(({ action }) => action && singletonActions.has(action))
        : input,
  },
});
