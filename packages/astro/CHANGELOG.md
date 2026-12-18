## @kumodocs/astro@0.5.0

### Kumodocs 17 support

- Support Kumodocs 17 in `peerDependencies`.

## @kumodocs/astro@0.4.1

### Smaller highlighted code in MDX

- MDX pages compile the tokens of code blocks into HTML, so pages are smaller and build faster: about 45% less build time on a 300-page site.
- The `span` of MDX components no longer applies to tokens, and `code` gets the HTML of a code block instead of children. Set `rehypeCodeOptions: { tokens: 'jsx' }` to keep them.
- `rehypeCode()` of `kumodocs-core` accepts the `tokens` option, and Sätteri uses it instead of its own.
- Deprecated `HighlightCompileOptions` of `@kumodocs/satteri/rehype-code`, use `RehypeCodeFromHighlighterOptions`.

## @kumodocs/astro@0.4.0

### Icons and other values in frontmatter code

- `kumodocs-mdx`: frontmatter in code and meta files in code are part of the compiled page, so they can hold any value, like `icon: <RocketIcon />`.
- `kumodocs-mdx`: meta files in code can be `meta.tsx` or `meta.jsx`.
- `kumodocs-core`: refactored `icon` of `pageSchema`, `metaSchema`, `PageData` and `MetaData` to accept a React element as well as an icon name.
- `@kumodocs/satteri`: `collectExports()` of plugins can replace the `frontmatter` export.
- `@kumodocs/astro`: frontmatter in code imports the components that it uses as JSX tags.
- Templates set page icons in frontmatter code, without `lucideIconsPlugin()`.

### Removed dynamic mode

- `kumodocs-mdx`: removed the `dynamic` option of collections, the `.source/dynamic.ts` entry and `kumodocs-mdx/runtime/dynamic`. Use [local-md](https://dev.kumose.cc/docs/integrations/content/local-md) for content compiled at runtime.
- `kumodocs-mdx`: removed `kumodocs-mdx/node/loader`.
- `kumodocs-mdx`: removed the deprecated `frontmatterSchema` and `metaSchema` of `kumodocs-mdx/config`: import `pageSchema` and `metaSchema` from `kumodocs-core/source/schema`.
- `kumodocs-mdx`: removed the deprecated `components` option of `getText('processed')`: pass components as page props with the `props` option of `getPage()`.
- `kumodocs-mdx`: `mdxOptions` and `satteriOptions` functions no longer receive the build environment.

### Async collections and processed Markdown by default

- `kumodocs-mdx`: doc collections are async by default. Their content loads when a page renders: read `body` and `toc` from `await page.data.load()`. Set `async: false` to load every page upfront.
- `kumodocs-mdx`: `page.data.lastModified` is available before the content loads, and `load()` no longer returns it.
- `kumodocs-mdx`: `includeProcessedMarkdown` is on by default, so `getText('processed')` works without config.
- `kumodocs-mdx`: removed `includeMDAST` and `getMDAST()`.
- `@kumodocs/astro`: refactored `includeProcessedMarkdown` to default to `true`.
- `kumodocs-core`: deprecated `mdxAsPlaceholder` of `remarkLLMs` and `renderPlaceholder()`: use `output: 'function'` with `asMarkdown()`.
- `@kumodocs/cli`: generated code matches the `async` option of your collection.
- `@kumodocs/cli`: no longer edits collection configs to enable processed Markdown. AI chat, `llms.txt`, MCP, WebMCP and EPUB refuse to install on a collection with `includeProcessedMarkdown: false`.
- Templates read page content with `load()`.

### Nearest `staticParams` of path params

- `kumodocs-core`: refactored path params: each `[name]` takes its values from the nearest list, so a page's own `staticParams` replace the list of its folder instead of narrowing it.
- `kumodocs-core`: the `staticParams` of shared meta files (`meta.$.json`) apply to path params.
- `kumodocs-core`: a shared `meta.$.json` next to a localized meta file like `meta.cn.json` no longer throws in a dynamic folder, and works like in a normal folder.
- `kumodocs-core`: refactored file priority with i18n: a file of the locale takes priority over a shared file (`$`), and a shared file over a file of the fallback locale, regardless of their order in the source.
- `kumodocs-core`: added `getFolderParams()`, which lists the params of dynamic folders for content sources that run meta files ahead of the loader.
- `kumodocs-mdx`: meta files in code run for each folder generated for the pages of their folder.
- `@kumodocs/local-content`: meta files in code run for each folder generated for the pages of their folder.
- `@kumodocs/astro`: meta files in code run for each folder generated for the pages of their folder, and outside dynamic folders like in Kumodocs MDX.

## @kumodocs/astro@0.3.2

### Replace the deprecated yuku packages

- Parse code with `@fumari/oxc-wasm`, one WebAssembly module for every platform.
- `remarkTs2js()` and `remarkTypeScriptToJavaScript()` keep the code as written in the JavaScript tab, with its comments and blank lines, and drop imports that only types use.
- A `ts2js` code block with an enum, a namespace with values or a parameter property fails with an error, while blocks that only `disableTrigger` converts stay TypeScript.

### Frontmatter in code parsed like its page

- `kumodocs-mdx` finds frontmatter in code with the parser of the page's compiler, including Sätteri with the Markdown features of its collection.
- `@kumodocs/astro` parses frontmatter in code and link references with the Markdown features of the project, so pages with math or other enabled syntax load.

## @kumodocs/astro@0.3.1

### Code blocks in Astro

- Show the title of code blocks.
- Render the Markdown content of components imported in MDX files with the MDX components, like code blocks in `<Step>`.

## @kumodocs/astro@0.3.0

### Code Blocks on Astro

- Code blocks are highlighted again, instead of rendering inside a second code block.

### Path params at runtime

- Refactored path params: each file of a dynamic path compiles once, and its content reads the params as `props` when rendering.
- Refactored `remarkShow`: conditions are checked when rendering, and the `define` option and `showElement` export are removed.
- The table of contents, structured data and processed Markdown of a page only include the `<show>` branches that show for its props, and give the values of its expressions.
- Headings with expressions get their IDs from the rendered text, and duplicate IDs only count the headings that show.
- Added the `props` option of `getPage()`: the content and outputs of the page follow these props, with its path params.
- Processed Markdown and search records resolve JSX elements like the page, with the components that it imports or declares and the MDX components of its props.
- Search records of Kumodocs MDX keep the elements of every component by default, set `filterElement` of `remarkStructure` to choose them.
- Deprecated the `components` option of `getText()`, pass MDX components as page props.
- Added `unstable_runtimeOutputs` in file data for custom content sources: the plugins export the outputs of a page as functions of its props. Without it, a document with `<show>` fails to compile.
- Added `rehypeHeading`, which gives headings their IDs from code. Kumodocs MDX, `@kumodocs/astro` and local Markdown enable it.
- Added `slugImportSource` of `remarkHeading`: a module that slugs heading IDs from the rendered text, for a custom `slug`.
- The client loader of Kumodocs MDX takes the params of a page: `preload(path, params)`, `getComponent(path, params)` and `useContent(path, props, params)`.
- Table of contents titles resolve MDX components from the page props.
- Loading a page of an async collection or of `@kumodocs/astro` no longer renders its structured data: `structuredData` of the loaded page is read without rendering, `structuredData()` renders it.
- Added the `search` target of `renderToMarkdown()`, which renders search records: `asMarkdown()` returns the target, so a component can give agents more than search indexes.
- Added the `markdown` namespace of `replaceSource()`, for edits of processed Markdown only.
- Search records no longer include the imports of included files.
- The frontmatter in code of Kumodocs MDX can use imports declared after it, and keeps the other variables declared in its statement.
- `@kumodocs/astro` supports frontmatter in code and meta files in code, like `meta.ts`.
- Async pages of Kumodocs MDX load their content once, and render without suspending again once loaded.

## @kumodocs/astro@0.2.2

### Path params and `<show>`

- A folder or file named `[name]` makes a page for each value listed in `staticParams` of its meta file or frontmatter.
- Each page is compiled for its params, read as `props`, and a file at a static path replaces the page of its value.
- `<show when={...}>` shows content on a condition. Conditions on params and inlined env vars are decided before headings, TOC, search and Markdown.
- The `define` option of Remark Show sets the values resolved at build time, like Vite's `define`, also per page.
- Custom sources give a dynamic file `dataAt()`, and `getStaticParams()` lists its params from any storage.

## @kumodocs/astro@0.2.1

### `components` of `<Content />` on Astro

- The `components` of `<Content />` render like in Astro MDX, `.astro` components included, so `createRelativeLink()` resolves relative links.

## @kumodocs/astro@0.2.0

### Moved the managed setup to `@fumapress/astro`

- Refactored: `@kumodocs/astro` is the integration for your own routes again.
- `src/kumodocs.config.ts`, `@kumodocs/astro/config`, `@kumodocs/astro/plugins/*`, `HomeLayout.astro` and `ReactContent.astro` moved to `@fumapress/astro`.
- Removed the `layout` and `page` options, use `ui.renderPage` of `@fumapress/astro`.
- See `@fumapress/astro` for the plugins of the managed setup.
- Added the `lastModified` collection option: `page.data.lastModified` is the date of the page's last commit.
- `toKumodocsSource()` accepts `baseDir` as its third argument.

## @kumodocs/astro@0.1.2

### Managed setup

- With `src/kumodocs.config.ts`, Kumodocs creates the routes of docs pages, search, `llms.txt` and the 404 page, and renders the layout.
- Customize the UI with the `layout` and `page` options, your own React modules; `css` loads your stylesheet.
- Replace the search engine with `useSearch()` or the dialog with `SearchDialog`, exported from the `layout` module.
- Add `takumiPlugin()` for OG images and `openapiPlugin()` for OpenAPI pages.
- Add `HomeLayout.astro` for your own pages.
- Support `includeProcessedMarkdown: { output: 'function' }`: MDX components define their Markdown form with `asMarkdown()`.

## @kumodocs/astro@0.1.1

### Official Astro support

- New `@kumodocs/astro` integration, running the Markdown features of Kumodocs on the Sätteri processor of Astro. It adds the React and MDX integrations unless they are configured.
- MDX content renders as one React island with the `components` of its collection, Kumodocs UI components work in full. Without them, it renders as Astro MDX.
- The `wrapper` component receives the props of `<Content />`, for providers like i18n.
- Islands with `transition:persist` keep their state on navigation, the content of the new page moves into them.
- The `collections` option defines the content directories of Kumodocs, each can override the options of the integration. `pageLoader()` and `metaLoader()` load them by name into Astro content collections with the schemas of Kumodocs, and `toKumodocsSource()` creates the source of Kumodocs. Its pages load their content with `page.data.load()`, like other content sources.
- The Astro template uses `@kumodocs/astro`.
