import { fileURLToPath } from 'node:url';
import * as path from 'node:path';
import { createUIRegistry } from '../../shared/registry.ts';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src');

export const registry = createUIRegistry({
  name: 'kumodocs/base-ui',
  dir,
  dependencies: {
    'kumodocs-core': null,
    'kumodocs-ui': null,
    react: null,
  },
  components: {
    'layouts/spacious': {
      unlisted: true,
      entry: ['layouts/spacious/index.tsx', 'layouts/spacious/page/index.tsx'],
    },
  },
});
