import { baseOptions } from '@/lib/layout.shared';
import { HomeLayout } from 'kumodocs-ui/layouts/home';
import { DefaultNotFound } from 'kumodocs-ui/layouts/home/not-found';

export function NotFound() {
  return (
    <HomeLayout {...baseOptions()}>
      <DefaultNotFound />
    </HomeLayout>
  );
}
