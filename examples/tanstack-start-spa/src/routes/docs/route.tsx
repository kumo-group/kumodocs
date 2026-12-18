import { createFileRoute, Outlet } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';
import { staticFunctionMiddleware } from '@tanstack/start-static-server-functions';
import { DocsLayout } from 'kumodocs-ui/layouts/docs';
import { useKumodocsLoader } from 'kumodocs-core/source/client';
import { source } from '@/lib/source';
import { baseOptions } from '@/lib/layout.shared';

export const Route = createFileRoute('/docs')({
  component: Layout,
  loader: () => loader(),
  // the page tree is the same for every page, load it once
  staleTime: Infinity,
});

const loader = createServerFn({
  method: 'GET',
})
  .middleware([staticFunctionMiddleware])
  .handler(async () => ({
    pageTree: await source.serializePageTree(source.getPageTree()),
  }));

function Layout() {
  const { pageTree } = useKumodocsLoader(Route.useLoaderData());

  return (
    <DocsLayout {...baseOptions()} tree={pageTree}>
      <Outlet />
    </DocsLayout>
  );
}
