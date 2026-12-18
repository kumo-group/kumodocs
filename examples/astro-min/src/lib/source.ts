import { getCollection } from 'astro:content';
import { loader } from 'kumodocs-core/source';
import { toKumodocsSource } from '@kumodocs/astro/source';

export const source = loader(
  toKumodocsSource(await getCollection('docs'), await getCollection('meta')),
  {
    baseUrl: '/docs',
  },
);
