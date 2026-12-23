import { defineCliConfig } from 'sanity/cli';

const nodeEnv = typeof process !== 'undefined' ? process.env : undefined;

const projectId = nodeEnv?.SANITY_STUDIO_PROJECT_ID || 'mpms-local';
const dataset = nodeEnv?.SANITY_STUDIO_DATASET || 'production';

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
});
