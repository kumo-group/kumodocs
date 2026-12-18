import type { BaseLayoutProps } from 'kumodocs-ui/layouts/shared';

export function baseOptions(locale: string): BaseLayoutProps {
  return {
    nav: {
      title: 'Waku',
      url: `/${locale}`,
    },
  };
}
