## @kumodocs/content@0.1.3

### Kumodocs 17 support

- Support Kumodocs 17 in `peerDependencies`.

## @kumodocs/content@0.1.2

### Smaller installs

- `kumodocs-preview` no longer bundles three copies of Shiki's languages and themes, about 30 MB less.
- `kumodocs-preview` no longer depends on `dotenv`.
- `@kumodocs/language` and the content source packages no longer ship source maps.
- `create-kumodocs-app` is 28 KB smaller.

### Faster preview

- `kumodocs-preview` highlights code blocks 5 to 8 times faster with `@pierre/highlights`.

## @kumodocs/content@0.1.1

### Mark packages side-effect free

All packages now declare `sideEffects` in `package.json`, so bundlers can tree-shake unused modules. Packages shipping stylesheets list them as side effects to keep CSS imports.

## @kumodocs/content@0.1.0

### Default to Base UI

Internal packages & templates now use Base UI rather than Radix UI.

# @kumodocs/content

## 0.0.3

### Patch Changes

- 2d8f596: fix `npm pack` skipping nested `node_modules`
- Updated dependencies [2d8f596]
  - kumodocs-core@16.7.14

## 0.0.2

### Patch Changes

- 690ddb9: bundle more deps
- Updated dependencies [690ddb9]
  - kumodocs-core@16.7.13

## 0.0.1

### Patch Changes

- f065406: Support fuma-content integration
- Updated dependencies [c2678c0]
- Updated dependencies [417f07a]
- Updated dependencies [bb07706]
- Updated dependencies [f065406]
  - kumodocs-core@16.6.17
