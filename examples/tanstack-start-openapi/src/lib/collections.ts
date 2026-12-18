import { defineDocs } from 'kumodocs-mdx/macro';

export const docs = defineDocs({
  dir: 'content/docs',
});

export const docsClient = docs.client();
