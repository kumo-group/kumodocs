import '../global.css';
import type { Viewport } from 'next';
import { baseUrl, createMetadata } from '@/lib/metadata';
import { Body } from '@/app/layout.client';
import { Framework, Provider } from '@/app/provider';
import { Geist, JetBrains_Mono } from 'next/font/google';
import { TreeContextProvider } from 'kumodocs-ui/contexts/tree';
import { source } from '@/lib/source';
import { i18n } from '@/lib/i18n';
import { notFound } from 'next/navigation';
import { i18nProvider, uiTranslations } from 'kumodocs-ui/i18n';
import { openapiTranslations } from 'kumodocs-openapi/i18n';
import { asyncapiTranslations } from '@kumodocs/asyncapi/i18n';
import { graphqlTranslations } from '@kumodocs/graphql/i18n';
import { storyTranslations } from '@kumodocs/story/i18n';
import { aiChatTranslations } from '@kumodocs/ai-chat/i18n';
import { zhTW } from '@kumodocs/language/zh-tw';
import { ja } from '@kumodocs/language/ja';

export const metadata = createMetadata({
  title: {
    template: '%s | Kumodocs',
    default: 'Kumodocs',
  },
  description: 'The React.js documentation framework.',
  metadataBase: baseUrl,
});

const translations = i18n
  .translations()
  .extend(uiTranslations())
  .extend(openapiTranslations())
  .extend(asyncapiTranslations())
  .extend(graphqlTranslations())
  .extend(storyTranslations())
  .extend(aiChatTranslations())
  .preset('zh-TW', zhTW())
  .preset('ja', ja());

const geist = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
});

const mono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0A0A0A' },
    { media: '(prefers-color-scheme: light)', color: '#fff' },
  ],
};

export default async function RootLayout({ params, children }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!i18n.languages.some((item) => item === lang)) notFound();

  return (
    <html lang={lang} className={`${geist.variable} ${mono.variable}`} suppressHydrationWarning>
      <Body>
        <Framework>
          <TreeContextProvider tree={source.getPageTree(lang)}>
            <Provider i18n={i18nProvider(translations, lang)}>{children}</Provider>
          </TreeContextProvider>
        </Framework>
      </Body>
    </html>
  );
}
