import { allDocs, allMetas } from 'content-collections';
import { loader } from 'kumodocs-core/source';
import { createMDXSource } from '@kumodocs/content-collections';

export const source = loader(createMDXSource(allDocs, allMetas), {
  baseUrl: '/docs',
});
