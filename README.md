# lindenne-web

The website of **Lindenne**, an independent studio that makes small software, carefully.
Built with Next.js, React, TypeScript and Tailwind CSS, and exported as a static site.

## Start

Needs Node.js 26 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Where things live

| Path | What it holds |
| --- | --- |
| `src/components/foundations/` | Every visual building block. The only place with HTML and styles |
| `src/components/home`, `products`, `team`, `layout` | Page sections, built from foundations |
| `src/content/` | All words, products, photos and links |
| `src/styles/tokens.css` | Every color |
| `photos/` | Original photos. `pnpm photos` saves web sizes to `public/photos/` |

## Add a product

1. Put its photo in `photos/` as a 4:5 image, then run `pnpm photos`.
2. Put a short 16:9 film of the real app in `public/films/` as `name.mp4`, with a still as `name.jpg`.
   Add a 780px wide phone film as `name-phone.mp4` and `name-phone.jpg`.
   Add a 1200 by 630 share picture as `public/share-<id>.jpg`, and fill in `search` with words
   people would search for.
3. Describe the photo in `src/content/photos.ts`.
4. Add the product to `src/content/products.ts`, with a `url` once it has a public page.
   Its page and its place on `/products` appear by themselves. The first two are on the homepage.

A new product also needs its own color in `src/styles/tokens.css`, and as a photo tone in foundations.

## Scripts

```bash
pnpm dev        # Run locally
pnpm lint       # Check the code rules
pnpm typecheck  # Check types
pnpm build      # Write the finished site to out/
pnpm photos     # Prepare web sizes of the photos
```

## Publish

Set `SITE_URL` to the full public address before `pnpm build`. While it is empty, search
engines are asked to stay away. Upload `out/` to a static host that serves `/team` from
`team.html` and shows `404.html` for missing pages.

## Guides

- [Code standards](.agents/rules/code-standards.md)
- [Brand guidelines](.agents/skills/brand-guidelines/SKILL.md)
- [First design in Figma](https://www.figma.com/design/dWPVJfIy2REsJ3KxpxoxNS)
