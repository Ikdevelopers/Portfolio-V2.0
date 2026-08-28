# Font Size Audit

Audit of every font size in `src/components/` and `src/pages/`, generated 2026-08-28.

## Tailwind scale used

There is no `tailwind.config` — the project uses **Tailwind v4 defaults** (12 / 14 / 16 / 18 / 20 / 24 / 30 / 36px…), plus custom `clamp()` display sizes.

Important: the `hero-heading`, `hero-sub`, `intro-text`, and `stat-number` class names have **no CSS rules** — their sizes come entirely from the inline `style={{ fontSize }}` on each element. The `@theme` tokens `--font-size-display-*` in `src/index.css` are defined but **unused**.

---

## 1. Tailwind `text-*` classes, grouped by file

### `src/layout/Navbar.jsx`
| Line | Size | Purpose |
|------|------|---------|
| 40, 80 | `text-sm` | nav links, CTA button |
| 140 | `text-xl` | logo |

### `src/layout/Footer.jsx`
| Line | Size | Purpose |
|------|------|---------|
| 49, 66 | `text-base` | column headings |
| 55, 74, 87, 88 | `text-lg` | links, copyright |
| 39 | `text-2xl` | tagline |

### `src/home/Hero.jsx`
| Line | Size | Purpose |
|------|------|---------|
| 57 | `text-2xl` | "hero-sub" eyebrow |
| 74, 81 | `text-sm` | CTA buttons |
| 90, 94, 98 | `text-lg` | stat labels |
| 127, 137, 141, 145, 149, 153 | `text-xs` | photo badges / skill pills |

### `src/home/IntroSection.jsx`
| Line | Size | Purpose |
|------|------|---------|
| 65 | `text-2xl` | eyebrow |
| 82, 84 | `text-base` | availability + intro body |

### `src/home/FeaturedWork.jsx`
| Line | Size | Purpose |
|------|------|---------|
| 50 | `text-sm` | index number |
| 61 | `text-lg` | category |
| 69 | `text-base` | tech chips |
| 78 | `text-xl` | year |
| 79 | `text-2xl` | arrow |
| 214 | `text-2xl` | eyebrow |
| 227 | `text-base` | "View all" link |

### `src/home/CTASection.jsx`
| Line | Size | Purpose |
|------|------|---------|
| 74 | `text-2xl` | eyebrow |
| 95 | `text-xl` | CTA button |

### `src/about/AboutHero.jsx`
| Line | Size | Purpose |
|------|------|---------|
| 36 | `text-2xl` | eyebrow |
| 73 | `text-lg` | photo caption |

### `src/about/BioSection.jsx`
| Line | Size | Purpose |
|------|------|---------|
| 69 | `text-lg` | stat labels |
| 79 | `text-2xl` | eyebrow |
| 85, 95 | `text-xl` | intro paragraphs |

### `src/about/ExperienceTimeline.jsx`
| Line | Size | Purpose |
|------|------|---------|
| 74 | `text-lg` | "Career" label |
| 94 | `text-base` | period (mono) |
| 104, 110 | `text-lg` | company, bullets |

### `src/work/WorkHero.jsx`
| Line | Size | Purpose |
|------|------|---------|
| 32 | `text-2xl` | eyebrow |

### `src/contact/ContactHero.jsx`
| Line | Size | Purpose |
|------|------|---------|
| 67 | `text-2xl` | eyebrow |
| 81, 87, 91, 95, 99 | `text-xs` / `text-sm` | status rows |
| 88 | `text-2xl` | local-time value |
| 92, 96, 100 | `text-base` | values |

### `src/contact/ContactForm.jsx`
| Line | Size | Purpose |
|------|------|---------|
| 98, 110 | `text-sm` | button, confirmation |

### `src/contact/FormField.jsx`
| Line | Size | Purpose |
|------|------|---------|
| 66, 81 | `text-xl` → `md:text-2xl` | input text |

### `src/contact/ContactInfo.jsx`
| Line | Size | Purpose |
|------|------|---------|
| 73, 75, 79, 89 | `text-sm` | status, section labels |
| 80 | `text-lg` → `md:text-xl` | email |

### `src/work/WorkGrid.jsx` (details in section 4)
| Line | Size | Purpose |
|------|------|---------|
| 13 | `text-[10px]` | tech badges |
| 88 | `text-xs` | overlay category/year |
| 91 | `text-2xl` → `md:text-4xl` | overlay title |
| 94 | `text-base` → `md:text-lg` | overlay summary |
| 102 | `text-xs` | index number |
| 110 | `text-lg` | arrow |
| 121 | `text-xl` | card footer title |
| 124 | `text-xs` | card footer year |

### `src/pages/*`
**None** — pages are pure compositions and add no font sizes of their own.

---

## 2. Inline `fontSize` / `clamp()` values, grouped by file

### `src/layout/Footer.jsx`
| Line | Value | Purpose |
|------|-------|---------|
| 26 | `clamp(3rem, 8vw, 7rem)` | giant call-to-action line |

### `src/home/Hero.jsx`
| Line | Value | Purpose |
|------|-------|---------|
| 61 | `clamp(2rem, 5vw, 6rem)` | h1 |
| 89, 93, 97 | `clamp(1.75rem, 3vw, 2.25rem)` | stat numbers |

### `src/home/IntroSection.jsx`
| Line | Value | Purpose |
|------|-------|---------|
| 70 | `clamp(1.75rem, 2vw, 5rem)` | intro lead |

### `src/home/FeaturedWork.jsx`
| Line | Value | Purpose |
|------|-------|---------|
| 62 | `clamp(2rem, 2.5vw, 2.75rem)` | **project card title** |
| 219 | `clamp(1.75rem, 3vw, 2.25rem)` | section heading |

### `src/home/CTASection.jsx`
| Line | Value | Purpose |
|------|-------|---------|
| 79 | `clamp(2rem, 5vw, 6rem)` | h2 |

### `src/about/AboutHero.jsx`
| Line | Value | Purpose |
|------|-------|---------|
| 39 | `clamp(2rem, 5vw, 6rem)` | h1 |

### `src/about/BioSection.jsx`
| Line | Value | Purpose |
|------|-------|---------|
| 54 | `clamp(1.75rem, 2vw, 5rem)` | intro lead |
| 65 | `clamp(3rem, 6vw, 6rem)` | stats |

### `src/about/ExperienceTimeline.jsx`
| Line | Value | Purpose |
|------|-------|---------|
| 75 | `clamp(2.5rem, 5vw, 5rem)` | h2 |
| 100 | `clamp(1.5rem, 3vw, 2.5rem)` | role headings |

### `src/work/WorkHero.jsx`
| Line | Value | Purpose |
|------|-------|---------|
| 35 | `clamp(2rem, 5vw, 6rem)` | h1 |

### `src/contact/ContactHero.jsx`
| Line | Value | Purpose |
|------|-------|---------|
| 70 | `clamp(1.75rem, 2vw, 3rem)` | intro lead |

---

## 3. CSS tokens (`src/index.css`)
| Token | Value | Status |
|-------|-------|--------|
| `--font-size-display-xl` | `clamp(3.5rem, 9vw, 9rem)` | **unused** |
| `--font-size-display-lg` | `clamp(2.75rem, 6vw, 6rem)` | **unused** |
| `--font-size-display-md` | `clamp(2rem, 4vw, 3.5rem)` | **unused** |
| `--font-size-display-sm` | `0.875rem` | **unused** — labeled "for eyebrow/label text" |

---

## 4. WorkGrid.jsx vs. the established scale

The eight sizes in WorkGrid (`text-[10px]`, `text-xs` ×3, `text-base`, `text-lg`, `text-2xl/4xl`, `text-xl`):

| Line | Current | Verdict | Suggested |
|------|---------|---------|-----------|
| 13 (tech badges) | `text-[10px]` (10px) | **Smallest in the project** — the only sub-12px text. Everything else uses `text-xs` (12px) as the floor, and `--font-size-display-sm: 0.875rem` is the defined token for this use case. | `text-xs` |
| 88 (overlay category/year) | `text-xs` | **On scale** — matches Hero badges, ContactHero status rows. | — |
| 91 (overlay title) | `text-2xl` → `md:text-4xl` (24 → 36px) | **Under-sized for a project title.** Sibling card title in `FeaturedWork.jsx:62` is `clamp(2rem, 2.5vw, 2.75rem)` (32–44px); the 36px cap lands 8px short. | Replace classes with `style={{ fontSize: 'clamp(2rem, 2.5vw, 2.75rem)' }}` to mirror FeaturedWork |
| 94 (overlay summary) | `text-base` → `md:text-lg` | **On scale** — body copy ranges base–xl (IntroSection `base`, BioSection/timeline `xl`). | — |
| 102 (index number) | `text-xs` | **Slightly under** FeaturedWork's index (`text-sm`, 14px). Works as a mono watermark. | `text-sm` (parity, optional) |
| 110 (arrow) | `text-lg` | **On scale.** | — |
| 121 (footer title) | `text-xl` (20px) | **Biggest gap.** This is the only title visible on mobile (overlay is hover-gated at `opacity-0`); at 20px it's ~60% of FeaturedWork's 32px minimum and far below its own overlay title (36px). | `text-2xl` → `md:text-3xl` |
| 124 (footer year) | `text-xs` | **On scale** — meta text. | — |

**Summary of inconsistencies:** `text-[10px]` breaks the 12px floor; the overlay title is 8px under the FeaturedWork card-title cap and doesn't use the `clamp()` convention; the mobile-visible footer title is drastically under-scaled.

### Recommended change batch for WorkGrid.jsx
1. Line 13: `text-[10px]` → `text-xs`
2. Line 91: `text-2xl font-semibold md:text-4xl` → remove those classes, add `style={{ fontSize: 'clamp(2rem, 2.5vw, 2.75rem)' }}`
3. Line 121: `text-xl` → `text-2xl md:text-3xl`
4. *(optional)* Line 102: `text-xs` → `text-sm` for index parity

Lines 88, 94, 110, 124 already sit on the established scale.

---

## 5. Housekeeping (related)
- All four `--font-size-display-*` tokens in `src/index.css` are unused.
- `hero-heading`, `hero-sub`, `intro-text`, `stat-number` have no stylesheet rules — heading sizes live entirely in inline styles, which is why WorkGrid drifted. Moving them into the display tokens (or CSS classes) would prevent future drift.
