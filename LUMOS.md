# Lumos

This site is built with [Lumos for Astro](https://lumosframework.com) v1.0.5.
Pages use Lumos's `BaseLayout`, layout wrappers, typography, buttons, cards and
images so every route shares the same spacing, type scale and color tokens.

## Theming

All colors, spacing, radii, type sizes and theme surfaces live in
`src/styles/base.css`. Change the swatches at the top of the file (the blue
accent is `--brand-500: #2337ff`) and the whole site updates.

Lumos has four theme classes: `theme-light`, `theme-dark`, `theme-brand` and
`theme-invert`. Apply them with the `theme` prop on `BaseLayout`, `Section` or
`Card`, or with the class name on any element. `BaseLayout` has a page-wide
`theme` prop too. Tag colors are tokens (`--tag-indigo-bg`, and so on) with
light values at `:root` and dark values in the dark theme block.

Site-specific classes in `src/styles/site.css` only use Lumos tokens, so they
follow whichever theme they sit in.

## Which files are yours

| Files | Purpose |
| --- | --- |
| `src/styles/base.css` | Theme tokens. Change values, keep token names. |
| `src/styles/site.css` | Site components: post cards, tag pills, article prose. |
| `src/components/site/` | Site components built from Lumos primitives. |
| `src/pages/`, `src/layouts/BlogPost.astro` | Routes and the blog post shell. |
| `src/consts.ts` | Site name, description, canonical URL, social links. |
| `src/content/`, `src/utils/heroImages.ts` | Blog posts and hero images. |
| `src/styles/{global,patterns,utilities}.css`, `src/components/*`, `src/layouts/BaseLayout.astro`, `src/utils/{seo,slots,style,slug,unique-id}.ts` | Lumos framework files. Replace on upgrade. |

`@/` imports from `src`, configured in `tsconfig.json` and `astro.config.mjs`.

Run `npm run check` to type-check `.astro` files and `npm run format` to format
the project with the included Prettier config.
