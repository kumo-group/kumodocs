import defaultMdxComponents from 'kumodocs-ui/mdx';
import { DocsBody } from 'kumodocs-ui/layouts/docs/page';
import type { MDXComponents } from 'mdx/types';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    ...components,
  } satisfies MDXComponents;
}

// for the Kumodocs integration, `wrapper` gives the content its prose styles
export default getMDXComponents({ wrapper: DocsBody });
