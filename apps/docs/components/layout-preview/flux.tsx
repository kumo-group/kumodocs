'use client';
import { DocsLayout } from 'kumodocs-ui/layouts/flux';
import * as Page from 'kumodocs-ui/layouts/flux/page';
import { createTree, getLayoutOptions, type PreviewProps } from './demo';
import { DemoPage } from './page';

const base = '/story/flux';
const tree = createTree(base);

export function FluxLayoutPreview(props: PreviewProps) {
  return (
    <DocsLayout {...getLayoutOptions(base, props)} tree={tree}>
      <DemoPage tree={tree} components={Page} />
    </DocsLayout>
  );
}
