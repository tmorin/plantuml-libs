---
type: wbc
wave: 004
status: completed
date: 2026-12-04
related:
  - https://github.com/tmorin/plantuml-libs/issues/98
  - docs/wav/wav-001-dependency-ci-refresh/wav-001-dependency-ci-refresh.md
---

# Wave 004 — GCP New Icon Set — Business Case

## Context

`gcp` builds from Google's legacy console icons (216 items, 22 groups).
Issue #98 asks whether to stay or migrate and recommends staying. The
maintainer decided on 2026-12-04 to migrate: the package mirrors the new
archives, with no compatibility for the legacy names.

No `docs/bkg/` or `docs/ana/` register exists; the source is issue #98.

What Google publishes, inspected on 2026-12-04 from
<https://cloud.google.com/icons> (archives under
`https://services.google.com/fh/files/misc/`):

| File | Content |
|---|---|
| `core-products-icons.zip` | 19 SVG, 4-colour, `Unique Icons/<Product>/SVG/<Name>-512-color[-rgb].svg` |
| `category-icons.zip` | 26 SVG, 2-colour, `Category Icons/<Category>/SVG/<Name>-512-color[-rgb].svg` |
| `google-cloud-product-icons.pdf` | "Updated: May 2026"; assigns each general product to one category |

Both zips also hold PNG files and `.DS_Store` entries (one `.ai` file in the
category zip). The PDF says the console's 2-tone blue icons are deprecated by
the end of 2025. Neither the pages read of the PDF nor the zip listings show
a licence file.

## Problems / Opportunities

- The package draws icons Google no longer uses, with no announced end of
  availability for the archive it depends on.
- The new set is far smaller (45 files against 216), so most
  `include('gcp/Item/...')` statements will break. Accepted by the maintainer.

## Options & Recommendation

- **A. Mirror the new archives (recommended, chosen).** 45 icons, named as
  Google names them. Nothing to maintain by hand. Most user includes break.
- **B. Keep product names through a CSV** mapping each product to a core or
  category icon. Fewer broken includes, but a table to maintain from the PDF.
  Rejected: the maintainer does not need to support existing users and wants
  the package as close to the artifact as possible.
- **C. Keep the legacy set beside the new one.** Two icon systems. Rejected.
- **D. Stay on legacy** (issue #98's proposal). Rejected by the maintainer.

## Vision

`gcp` contains exactly what Google's two new archives contain, organised and
named the same way, ready to be released as a major version.
