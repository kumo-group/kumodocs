import { asyncapiTranslations } from '@kumodocs/asyncapi/i18n';
import { graphqlTranslations } from '@kumodocs/graphql/i18n';
import { storyTranslations } from '@kumodocs/story/i18n';
import { defineI18n } from 'kumodocs-core/i18n';
import { openapiTranslations } from 'kumodocs-openapi/i18n';
import { uiTranslations } from 'kumodocs-ui/i18n';
import { zhTW } from '../src/zh-tw';

const i18n = defineI18n({
  languages: ['en', 'cn'],
  defaultLanguage: 'en',
});

const t1 = i18n
  .translations()
  .extend(uiTranslations())
  .extend(openapiTranslations())
  .preset('cn', zhTW());

const t2 = i18n
  .translations()
  .extend(uiTranslations())
  .extend(openapiTranslations())
  .extend(asyncapiTranslations())
  .extend(graphqlTranslations())
  .extend(storyTranslations())
  .preset('cn', zhTW());

console.log(t1, t2);
