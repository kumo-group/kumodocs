import { fileURLToPath } from 'node:url';
import * as path from 'node:path';
import { createUIRegistry } from '../../shared/registry.ts';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src');

export const registry = createUIRegistry({
  name: 'kumodocs/radix-ui',
  dir,
  dependencies: {
    'kumodocs-core': null,
    '@kumodocs/radix-ui': null,
    'kumodocs-ui': 'npm:@kumodocs/radix-ui',
    react: null,
  },
});
