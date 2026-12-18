import type { ParsedAppConfig } from '@/config/global';
import { getSource } from '@/lib/source';
import type { DocsLayoutProps } from 'kumodocs-ui/layouts/docs';
import type { HomeLayoutProps } from 'kumodocs-ui/layouts/home';
import { KumodocsLogo } from '@/components/logo';
import type { BaseLayoutProps } from 'kumodocs-ui/layouts/shared';
import { getConfigRuntime } from '@/config/load-runtime';

export function layoutConfig(config: ParsedAppConfig) {
  const { base } = config.layout;

  return {
    async base(): Promise<BaseLayoutProps> {
      let defaultConfig: BaseLayoutProps | undefined;
      if (typeof base === 'function') defaultConfig = await base();
      else if (typeof base === 'object') defaultConfig = base;

      return {
        ...defaultConfig,
        nav: {
          title: (
            <>
              <KumodocsLogo className="size-5" />
              Fumapress
            </>
          ),
          ...defaultConfig?.nav,
        },
      };
    },
    async docs(): Promise<DocsLayoutProps> {
      const config = await getConfigRuntime();
      const source = await getSource(config);
      return {
        tree: source.getPageTree(),
        ...(await this.base()),
      };
    },
    async home(): Promise<HomeLayoutProps> {
      return this.base();
    },
  };
}
