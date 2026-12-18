import { loader } from 'kumodocs-core/source';
import { createAsyncAPI } from '@kumodocs/asyncapi/server';
import { defineDocs } from 'kumodocs-mdx/macro';

const docs = defineDocs({
  dir: 'content/docs',
});

export const asyncapi = createAsyncAPI({
  // input files
  input: ['./slack-rtm.yaml', './scalar.yaml'],
});

export const source = loader(
  {
    docs: docs.toKumodocsSource(),
    asyncapi: await asyncapi.staticSource({
      baseDir: 'asyncapi',
    }),
  },
  {
    baseUrl: '/docs',
    plugins: [asyncapi.loaderPlugin()],
  },
);
