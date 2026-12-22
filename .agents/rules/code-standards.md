---
trigger: always_on
description: Enforce Lindenne website code standards for naming, inline comments, line wrapping, JSX layout spacing, separated types and content, brand foundations, accessibility, and performance.
---

# Code Standards — Lindenne

This document defines the coding conventions for the **Lindenne** website. Every file, component, and pull request should follow these rules to keep the project clean, predictable, and easy to read.

---

## 1. Naming

* **No single-character variable names.** Always use clear, descriptive names, including inside loops, array callbacks, event handlers, and `catch` blocks.
  ```ts
  // Avoid
  products.map((x, i) => x.name);
  try { ... } catch (e) { ... }

  // Prefer
  products.map((product, index) => product.name);
  try { ... } catch (error) { ... }
  ```
* Use descriptive boolean prefixes (`isPlaying`, `hasPhoto`, `canHire`).
* Name files consistently:
  * React components: `PascalCase.tsx` (e.g., `ProductSection.tsx`)
  * Utilities, content, types: `kebab-case.ts` or clear role names (`types.ts`, `products.ts`)

---

## 2. Comments

* **Only write inline comments to explain *why*** a piece of code exists (a business rule or subtle workaround). Do not restate what the code already says.
* **Do not use dashes inside inline comments** (no `-`, `--`, or `—`). Write short, plain sentences.
  ```ts
  // Avoid
  // Observer - pause video when off screen

  // Prefer
  // Films play only while visible so the page stays light on phones.
  observer.observe(video);
  ```

---

## 3. Formatting, Line Wrapping & JSX Layout Spacing

* **Wrap long lines cleanly.** Keep lines around **80–100 characters max**. Break long function parameters, prop lists, object literals, and chained calls onto separate lines with proper indentation.
* **Add a blank line between sibling JSX layout sections** so the page structure is obvious at a glance.
  ```tsx
  return (
    <main>
      <StudioStatement />

      <ProductSections />

      <HowWeWork />
    </main>
  );
  ```

---

## 4. Separation of Concerns (Types, Content, UI)

* **Types live in dedicated `types.ts` files.** Do not crowd page or component files with large inline type definitions.
* **Copy and product data live in content files**, not inside components. Adding a product means adding one entry and its photo, never editing the layout.
* **Site details live in one config file:** domain, contact email, and external links. Never repeat them in components.
* **Pages compose sections.** A page file imports content and renders sections. It holds no styling or logic of its own.

---

## 5. Styling & Foundations Discipline

* **Pages and sections import everything visible from `@/components/foundations`.** They contain no HTML elements, no `className`, and no `style`. ESLint fails any file outside `src/components/foundations/` that does.
  ```tsx
  // Avoid
  <div className="py-20"><h2 className="text-4xl">Products</h2></div>

  // Prefer
  <Band><SectionTitle>{HOME_COPY.principlesTitle}</SectionTitle></Band>
  ```
* **Missing a look or layout? Add a prop or component to foundations first,** then use it.
* `src/styles/tokens.css` holds every color. `src/app/globals.css` holds every type size. Never write a hex value anywhere else.
* `Band`, `InkPanel` and the footer set their own text colors, so text stays readable on every background.
* Follow [`.agents/skills/brand-guidelines/SKILL.md`](../skills/brand-guidelines/SKILL.md) for every color, size, and word.
* Product colors apply only to that product's own photo or panel.

---

## 6. Accessibility, Speed & Search

* Use real landmarks, one `h1` per page, and headings in order.
* Every link and control works by keyboard, shows a visible focus outline, and has a touch target of at least 44px on phones.
* Text meets WCAG AA contrast. The brand guidelines list the safe pairs.
* Serve pages as ready-made HTML, so content and links work before JavaScript loads.
* Ship JavaScript only where something is interactive.
* Give every photo its dimensions, a modern format, and sizes for phone and desktop. Load only the hero photo early.
* Host fonts with the site. Do not load them from another company's server.
* Every page has its own title, description, canonical address, and sharing image.
* Respect the visitor's reduced motion setting.

---

## 7. Honesty & Privacy

* Do not publish placeholder products, invented clients, quotes, or numbers.
* Do not add analytics, cookies, or third-party scripts without asking first.
* Keep secrets out of the repository and out of browser code.
