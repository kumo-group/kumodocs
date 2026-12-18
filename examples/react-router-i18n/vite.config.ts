import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { kumodocsMdx } from 'kumodocs-mdx/vite';

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [kumodocsMdx(), tailwindcss(), reactRouter()],
});
