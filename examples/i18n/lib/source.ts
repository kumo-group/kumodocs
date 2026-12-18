import { loader } from 'kumodocs-core/source';
import { i18n } from '@/lib/i18n';
import { defineDocs } from 'kumodocs-mdx/macro';

const docs = defineDocs({
  dir: 'content/docs',
});

export const source = loader(docs.toKumodocsSource(), {
  baseUrl: '/docs',
  i18n,
});
