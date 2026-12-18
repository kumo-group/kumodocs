import { getCollection } from 'astro:content';
import { loader } from 'kumodocs-core/source';
import { toKumodocsSource } from '@kumodocs/astro/source';
import { i18n } from './i18n';

export const source = loader(
  toKumodocsSource(await getCollection('docs'), await getCollection('meta')),
  {
    baseUrl: '/docs',
    i18n,
  },
);
