---
packages:
  'kumodocs-openapi': patch
  '@kumodocs/asyncapi': patch
  '@kumodocs/graphql': patch
  '@kumodocs/json-schema': patch
---

### Run API docs without Node.js modules

- The server of API docs starts on runtimes without Node.js modules, like Cloudflare Workers without `nodejs_compat`. Pass your schema as text, an object or a URL there, as files can't be read.
