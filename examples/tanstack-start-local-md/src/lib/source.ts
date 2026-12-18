import { lucideIconsPlugin } from 'kumodocs-core/source/lucide-icons';
import { docsRoute } from './shared';
import { localMd } from '@kumodocs/local-md';
import { watchWithDevServer } from '@kumodocs/local-md/dev/ws';
import { dynamicLoader, llms } from 'kumodocs-core/source';

const docs = localMd({
  dir: 'content/docs',
});

if (import.meta.env.DEV) {
  void watchWithDevServer(docs);
}

const source = dynamicLoader(docs.dynamicSource(), {
  baseUrl: docsRoute,
  plugins: [lucideIconsPlugin()],
});

export async function getSource() {
  return source.get();
}

export const docsLlms = llms(getSource, {
  renderPage: (page) => `# ${page.data.title} (${page.url})

${page.data.content}`,
});
