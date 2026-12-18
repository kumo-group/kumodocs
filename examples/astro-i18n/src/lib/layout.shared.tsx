import { uiTranslations } from 'kumodocs-ui/i18n';
import type { BaseLayoutProps } from 'kumodocs-ui/layouts/shared';
import { zhTW } from '@kumodocs/language/zh-tw';
import { i18n } from './i18n';

export const translations = i18n.translations().extend(uiTranslations()).preset('cn', zhTW());

export function baseOptions(locale: string): BaseLayoutProps {
  return {
    nav: {
      title: 'Kumodocs on Astro',
      url: locale === i18n.defaultLanguage ? '/' : `/${locale}`,
    },
  };
}
