import { getCollection } from 'astro:content';
import { llms, loader } from 'kumodocs-core/source';
import { toKumodocsSource } from '@kumodocs/astro/source';
import { docsRoute } from './shared';

export const source = loader(
  toKumodocsSource(await getCollection('docs'), await getCollection('meta')),
  {
    baseUrl: docsRoute,
  },
);

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
});
