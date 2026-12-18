## @kumodocs/json-schema@0.3.11

### Keep declared fields in object examples

- Examples with additional properties use names that do not overwrite declared fields.

### Generate integers for fractional bounds

- Integer examples stay within inclusive minimum and maximum bounds when a bound is fractional.

### Keep sampled numbers within all bounds

- Number samples satisfy every bound when a schema mixes inclusive and exclusive limits.

### Honor `minItems` in array samples without an item schema

- Example arrays without an item schema contain the minimum number of values.
- Items after the `prefixItems` of a tuple follow its `items` schema.

## @kumodocs/json-schema@0.3.10

### Shared schemas in unions

- Fix `matches()` accepting a value that a schema shared by several union members rejects.

## @kumodocs/json-schema@0.3.9

### Print `const` values in type names

- Schemas with `const`, like `oneOf: [{ const: 'asc' }, { const: 'desc' }]`, print `"asc" | "desc"` instead of an empty type.

## @kumodocs/json-schema@0.3.8

### Sample a primitive `$ref` in `allOf`

- Sample `{ allOf: [{ $ref }] }` of a string or number schema as its type instead of `null`.

### Print the types of a titled `type` array

- `stringify()` prints `{ title: 'Age', type: ['integer', 'null'] }` as `integer | null` instead of `Age`.

### Respect `maxProperties` in map samples

- Sample at most `maxProperties` entries of an object with only `additionalProperties`.

### Sample numbers inside exclusive bounds

- Sampled numbers stay inside narrow exclusive ranges, like `exclusiveMinimum: 0.1` with `exclusiveMaximum: 0.9`.

## @kumodocs/json-schema@0.3.7

### Type labels by type

- `SchemaData` of primitives keeps their JSON Schema type in `primitive`.
- Type labels of the Schema UI have a `data-type` attribute, like `string` or `object`, for styling them by type.

### Keep the parent's `required` in `oneOf`/`anyOf` variants

A `oneOf`/`anyOf` variant in the Schema UI takes the properties of its parent schema, and now its `required` list as well, so a required parent property is no longer shown as optional in each variant.

## @kumodocs/json-schema@0.3.6

### Fix playground crash on free-form JSON request bodies

- The playground no longer crashes with free-form JSON request bodies.

## @kumodocs/json-schema@0.3.5

### Schema UI links through unions

Copied property links restore the selected `oneOf`/`anyOf` members and the schemas opened from them again, instead of staying at the root.

Fix [#3732](https://github.com/fuma-cli/issues/3732)

## @kumodocs/json-schema@0.3.4

### Recursive schemas in `mergeAllOf()`

- Recursive schemas no longer overflow, e.g. subtypes that extend a parent listing them in `oneOf` merge to the parent's keywords and their own.
- Nested schemas defined by multiple members, like a property, are combined with `allOf` and merged when read.
- Keywords of a composed schema win over its members, including `readOnly` and `writeOnly`.

Fix [#3724](https://github.com/fuma-cli/issues/3724)

## @kumodocs/json-schema@0.3.3

### Info tags that open schemas

- An `InfoTag` with `open: { name, $ref }` opens the schema `$ref` in Schema UI, like the type of a property.

## @kumodocs/json-schema@0.3.2

### Support `__proto__` as a property name

- Fields named `__proto__` are stored as own properties, instead of changing the prototype of their parent object.
- Samples and merged schemas keep properties named `__proto__`, `constructor` and `prototype`.

## @kumodocs/json-schema@0.3.1

### Faster API pages and search indexes

- Schema UI generates the schemas it shows when they open, instead of every schema reachable from the root.
- Inline schemas are identified by their position, links to their properties copied before this version no longer open them.
- TypeScript definitions of bodies are generated when copied.
- Search indexes take breadcrumbs from one walk of the page tree, instead of a search for each page.

## @kumodocs/json-schema@0.3.0

### Headless Schema UI

`<SchemaUIProvider />` from `@kumodocs/json-schema/react/client` holds the state of a Schema UI: the schemas opened from properties, the selected members of unions, and links to a property. `useSchemaUI()` reads and navigates it.

The Schema UI installed with Kumodocs CLI (`api-docs/schema`) is built on it, so the installed code is only UI.

## @kumodocs/json-schema@0.2.0

### JSON Schema toolkit

#### `@kumodocs/json-schema`

The JSON Schema utilities of API pages are now their own package, with no Kumodocs dependencies:

```ts
import { dereference, matches, mergeAllOf, sample, stringify } from '@kumodocs/json-schema';
import { bundle } from '@kumodocs/json-schema/bundle';
```

`bundle()` is a separate entry because it reads files and URLs, everything else runs in the browser.

`@kumodocs/json-schema/react` renders a schema into the data an API page draws: `generateSchemaUI()` with the `SchemaData` and `InfoTag` types. It was in the Schema UI before, where every install copied it. A labelled tag can be `prose`, for values like a Markdown deprecation reason.

They were `@kumodocs/api-docs/schema/*` before, and the API was cleaned up while moving:

| Before                                         | Now                                    |
| ---------------------------------------------- | -------------------------------------- |
| `ParsedSchema`                                 | `JsonSchema`                           |
| `NoReference` / `NoReferenceSwallow`           | `Dereferenced` / `DereferencedShallow` |
| `dereferenceShallow(schema)`                   | `dereference(schema)`                  |
| `matchesSchema(schema, value)`                 | `matches(schema, value)`               |
| `typeMatches(value, type)`                     | `matchesType(value, type)`             |
| `schemaToString(schema, FormatFlags.UseAlias)` | `stringify(schema, { alias: true })`   |

#### Trim code usages and TypeScript definitions

`createOpenAPIBaseRenderer()` from `kumodocs-openapi` registers no code usage generators and no TypeScript definitions, so a page built on it bundles only what you pass:

```tsx
import { createCodeUsageGeneratorRegistry } from 'kumodocs-openapi/requests/generators';
import { curl } from 'kumodocs-openapi/requests/generators/curl';

createOpenAPIBaseRenderer({
  shiki,
  codeUsages: createCodeUsageGeneratorRegistry().register(curl),
  components: { ... },
});
```

`createOpenAPIRenderer()` and `kumodocs-openapi/ui` register every language and TypeScript definitions for you.

#### Remove `useStorageKey()`

The hook returned `(name) => storageKeyPrefix + name`. Read the prefix from the page instead:

```tsx
const { storageKeyPrefix } = useOpenAPI();
localStorage.getItem(`${storageKeyPrefix}my-key`);
```

`useAsyncAPI()` works the same way.

#### `@kumodocs/api-docs` is no longer published

It held the UI the integrations share, and that UI is now either bundled into them or installed with Kumodocs CLI, so nothing imports it by name any more. If you imported it directly:

| Before                                     | Now                                                  |
| ------------------------------------------ | ---------------------------------------------------- |
| `@kumodocs/api-docs/schema/*`              | `@kumodocs/json-schema`                              |
| `@kumodocs/api-docs/components/schema*`    | `npx @kumodocs/cli add kumodocs/api-docs/schema`     |
| `@kumodocs/api-docs/components/*` (the UI) | installed with the component that uses it            |
| `@kumodocs/api-docs/i18n`                  | the integration's own `Translations` covers its keys |
| `@kumodocs/api-docs/css/preset.css`        | already included by the integration's preset         |

The CLI namespace is unchanged, `kumodocs/api-docs/schema` still installs the Schema UI.
