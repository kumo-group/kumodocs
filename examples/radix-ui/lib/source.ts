import { llms, loader } from 'kumodocs-core/source';
import { docsRoute } from './shared';
import { defineDocs } from 'kumodocs-mdx/macro';
import { metaSchema, pageSchema } from 'kumodocs-core/source/schema';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
  },
  meta: {
    schema: metaSchema,
  },
});

// See https://dev.kumose.cc/docs/headless/source-api for more info
export const source = loader(docs.toKumodocsSource(), {
  baseUrl: docsRoute,
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
});
