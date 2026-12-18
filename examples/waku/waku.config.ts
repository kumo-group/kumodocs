import { defineConfig } from 'waku/config';
import { kumodocsMdx } from 'kumodocs-mdx/vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: {
    resolve: {
      tsconfigPaths: true,
      dedupe: ['waku'],
    },

    plugins: [tailwindcss(), kumodocsMdx()],
  },
});
