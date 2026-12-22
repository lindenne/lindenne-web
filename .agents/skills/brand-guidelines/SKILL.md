---
name: brand-guidelines
description: Lindenne brand and design rules for logo, color, type, layout, photography, motion, and writing. Use before designing, building, or writing anything people see on the Lindenne website.
---

# Brand Guidelines

Lindenne should feel like a sculptor's workshop: quiet, exact and made by hand.
The name comes from the linden tree, whose pale wood sculptors have carved for
centuries. Our products start whole, then we cut away what doesn't belong.

**The built site is the reference for size, layout and motion.** The first design is in
[Figma](https://www.figma.com/design/dWPVJfIy2REsJ3KxpxoxNS) and still holds the logo, colours
and photos, but its type is about twice too large and it has no motion.

## Principles

1. **Cut until only the useful part is left.** If a section can go, remove it.
2. **One strong thing per view.** One photo or one statement leads. The rest stays quiet.
3. **Small and precise beats big.** Luxury comes from space, alignment and real detail, not poster-size type.
4. **Products own their colour.** Lindenne stays green, white and ink.
5. **Say the plain thing.** Write "Small software, carefully made", not "Crafting digital excellence".

## Logo

- The wordmark is **Lindenne** set in Belleza, in ink or white. It leads everywhere.
- For app icons and avatars only, use the **carved L**: `brand/logo-carved-ink.svg`. Each stroke
  has a lit side and a shaded side, like a letter cut with a chisel.
- `brand/logo-carved-green.svg` is for large uses only, such as a poster or banner. It fades when small.
- Do not redraw the carved L, change its two tones, or place it next to the wordmark.
- Do not add a symbol, outline, gradient or tagline to the wordmark.
- Products keep their own name and look. Lindenne signs underneath: "by Lindenne".

## Colour

Code uses the token, never the hex value.

| Role | Token | Value |
|---|---|---|
| Blossom, the home colour | `--brand-blossom` | `#c7c9a0` |
| Page background | `--bg-canvas` | `#ffffff` |
| Tinted band | `--bg-subtle` | `#eff1e9` |
| Dark band | `--bg-ink` | `#1b2117` |
| Hairline | `--border-default` | `#d5d9cb` |
| Main text | `--ink-primary` | `#1b2117` |
| Supporting text | `--ink-secondary` | `#5c6352` |
| Text on ink | `--ink-inverse` | `#ffffff` |
| Quiet text on ink | `--brand-blossom` | `#c7c9a0` |
| First Bell only | `--product-first-bell` | `#1b2e4e` |
| VeriPage only | `--product-veripage` | `#b18274` |

- White covers most of every page. Blossom opens and closes it.
- On Blossom, use main text only. Supporting text is too faint there.
- On Clay, use ink text. White text is too faint there.
- There is one light theme. A dark mode needs its own design first.

## Typography

**Belleza** is for names and big statements. It has one weight, so never fake a bold.
**Hanken Grotesk** is for everything people read closely, in Regular (400) and Medium (500).

| Use | Primitive | Phone to desktop |
|---|---|---|
| Page title | `HeroTitle` | 42 to 64px |
| Section title | `SectionTitle` | 32 to 42px |
| Statement | `Statement` | 26 to 34px |
| Name or fact | `NameTitle` | 22px |
| Lead | `LeadText` | 18px |
| Reading text | `Copy` | 16px |
| Menu, buttons, notes | `Caption`, `NavLink`, `ButtonLink` | 15px |

- Use sentence case always. No all-caps, and no small label above a heading.
- `src/app/globals.css` holds the exact sizes, line heights and tracking.

## Layout

- Content never grows wider than 1400px, however large the screen is. Bands of colour may
  reach the edges, words and photos may not.
- Side margins are 20px on phones and 32px on desktop. The column gap is 24px.
- Photos and panels have 8px corners. Buttons and films have 6px corners. No shadows.
- Separate facts with a hairline. No cards inside cards, and no badges.

## Top bar

It behaves like First Bell's: clear at the top of the page, then a compact frosted bar that
floats after scrolling. Products and Studio open small menus. On phones there is one menu.

## Homepage

The order is hero, statement, products, how we work, team for hire, contact.

- **Every product shows itself working.** A film of the real app sits beside its carved
  object, then three short facts. Never draw a fake interface.
- Products alternate the side the film is on.
- Only the first two products appear on the homepage. `/products` lists every product, and
  each one has its own page with its film, facts and smaller features.
- The footer signs off with the name Lindenne at 120px, beside the links. It is a signature, not a poster.
- **Team for hire** ("Borrow our workshop") sits below the products, because they are the
  proof. Publish it only when the studio can take on client work.
- "A price you can read" is a promise. Until every product shows its price, "Quick to learn"
  takes its place under How we work.
- A product without a public page says "Coming soon" instead of linking nowhere.

## Photography

- **Subject:** one object in pale linden wood, with visible chisel marks.
- **Setting:** one plain background and one low sun from the left. No screens, plants or people.
- **Products:** each gets one carved object and one colour. First Bell is a school bell on
  navy. VeriPage is a stack of pages on clay.
- **Studio:** the single curl of wood shaving on Blossom is the main image. Close-ups of
  carved wood support it.
- **Check the outline.** Look at every object as a plain silhouette before using it. Avoid
  long shapes with round ends or paired balls, which can look suggestive.
- Current photos are AI-generated. Do not describe them as real carvings.

## Motion

- **Arrival:** content comes in once from a 9px blur over 0.9 seconds, 120ms apart.
- **Photos:** they settle from slightly larger as they arrive, and move a little on hover.
- **Films:** they play only while on screen, without sound, and always have a pause button.
- Nothing bounces, spins or loops for decoration.
- Everything is still, and films wait for a tap, when the visitor asks for reduced motion.

## Writing

- Use short, concrete sentences and everyday words.
- Name what a product does and who it is for.
- Workshop words such as "cut", "carve" and "maker" are seasoning. Use one per section at most.
- Do not claim clients, awards, team size or years that are not true.

## Avoid

Decorative gradients, glass effects, glowing shapes, rows of identical icon cards, pill badges,
stock photos of teams, invented testimonials, and words like "seamless", "empower" and
"next-generation".
