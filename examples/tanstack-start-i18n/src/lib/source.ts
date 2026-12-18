import { loader } from 'kumodocs-core/source';
import { defineDocs } from 'kumodocs-mdx/macro';
import { i18n } from '@/lib/i18n';

const docs = defineDocs({
  dir: 'content/docs',
});

export const docsClient = docs.client();

export const source = loader(docs.toKumodocsSource(), {
  baseUrl: '/docs',
  i18n,
});
