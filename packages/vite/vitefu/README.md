Derived from `vitefu`, trimmed to what `getConfig` needs.

`vitefu` stops at the first non-framework dependency, but Kumodocs has ESM dependencies that reference CJS ones (e.g. `kumodocs-core > ... > micromark > debug`), so this version keeps traversing below framework packages.
