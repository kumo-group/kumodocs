import { localHtml } from '@kumodocs/local-html';
import { watchWithDevServer } from '@kumodocs/local-html/dev/ws';
import { dynamicLoader } from 'kumodocs-core/source';
import { lucideIconsPlugin } from 'kumodocs-core/source/lucide-icons';

const pages = localHtml({
  dir: 'content/pages',
  // an exported document repeats its title in the content, but `<DocsTitle />` already renders it
  exclude: ['h1'],
});

// keeps the loader in sync with `local-html dev`, see the `dev` script
if (process.env.NODE_ENV === 'development') {
  void watchWithDevServer(pages);
}

// See https://dev.kumose.cc/docs/headless/source-api for more info
export const pagesLoader = dynamicLoader(pages.dynamicSource(), {
  baseUrl: '/docs',
  // turns the `kumodocs:icon` meta of a page into a Lucide icon
  plugins: [lucideIconsPlugin()],
});

export function getSource() {
  return pagesLoader.get();
}
