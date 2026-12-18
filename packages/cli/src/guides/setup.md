# Build a docs site with Kumodocs

There is no Kumodocs site in this folder yet. Do both steps.

## 1. Create the Site

For a new site in a new folder:

```bash
npx create-kumodocs-app@latest my-docs --template +next+kumo-docs-mdx --install --yes
```

- `my-docs` is the folder to create.
- `--template` picks the framework: `+next+kumo-docs-mdx` (Next.js), `react-router`, `tanstack-start`, `waku` or `astro`. Use Next.js unless the user asks for another one.
- The templates for static sites and the other options are listed in https://dev.kumose.cc/docs/cli/create-kumodocs-app.md

To add docs to an existing app instead, run this in the folder of the app:

```bash
npx @kumodocs/cli@latest init
```

- The CLI detects the framework, and adds the docs pages with their own layout beside the existing routes. `--i18n` sets up internationalization.
- It asks before it overwrites a file. Without a terminal, it keeps the file and prints its name. Pass `--yes` only when every file it writes can be overwritten.
- To merge a file that the CLI kept, follow the manual installation of the framework, like https://dev.kumose.cc/docs/next/manual-installation.md

## 2. Continue in the Site

The new site is still a template. Run this command again in the folder of the site:

```bash
cd my-docs
npx @kumodocs/cli@latest agent
```

It prints the guides for planning and writing the pages, design and features. Read them before you write any page.
