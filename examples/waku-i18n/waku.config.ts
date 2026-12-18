import { defineConfig, type Config } from 'waku/config';
import { kumodocsMdx } from 'kumodocs-mdx/vite';
import tailwindcss from '@tailwindcss/vite';
import type { UserConfig } from 'vite';

export default defineConfig({
  vite: {
    resolve: {
      tsconfigPaths: true,
      dedupe: ['waku'],
    },
    plugins: [tailwindcss(), kumodocsMdx()],
  } satisfies UserConfig as Config['vite'],
});
