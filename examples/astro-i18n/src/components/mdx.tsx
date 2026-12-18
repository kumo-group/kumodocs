import defaultMdxComponents from 'kumodocs-ui/mdx';
import { DynamicLink } from 'kumodocs-core/dynamic-link';
import { DocsBody } from 'kumodocs-ui/layouts/docs/page';
import type { MDXComponents } from 'mdx/types';
import { ContentProvider, type ProviderProps } from '@/components/provider';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    // links with the locale, like `/[lang]/docs`
    DynamicLink,
    ...components,
  } satisfies MDXComponents;
}

// for the Kumodocs integration, `wrapper` receives the props of `<Content />`
export default getMDXComponents({
  wrapper: ({ children, ...props }: ProviderProps) => (
    <ContentProvider {...props}>
      <DocsBody>{children}</DocsBody>
    </ContentProvider>
  ),
});
