# Technical inference illustrations

Technical diagrams continue throughout the article. The limit on later illustrations applies only to kitchen analogies.

## Kernel tile size — superseded by HTML

Source: supplied image `codex-clipboard-EAuPVh.png`.
Blog asset: `img/inference/kernel-tile-size.webp` (3840 × 2500).

The article now uses `_includes/inference-diagrams/matrix-tiles.html`: one HTML comparison showing all eight tiles across the same 24 × 1,024 output matrix at both tile heights. The supplied image and its prompt are retained for reference, but the image is no longer displayed. Keep the other technical diagrams.

Prompt:

Create a two-panel technical illustration explaining GPU tile size, matching the blog’s style: warm cream background, crisp dark outlines, muted amber highlights, and large readable labels.

Title: **“Make the tile fit the work”**

Small subtitle: **“A tile is a block of matrix work processed together.”**

Both panels show the same illustrative calculation requiring 24 rows.

**Left panel — “128-row tile”**

Draw a tall rectangular grid with 128 row positions. Highlight the first 24 rows in amber. Show the remaining 104 positions in pale gray with subtle diagonal hatching. Label two brackets **“24 useful rows”** and **“104 unused positions.”**

**Right panel — “32-row tile”**

Draw a grid with the same width and row spacing, but only 32 row positions. It must be exactly one-quarter the height of the left grid. Highlight the same 24 rows in amber. Hatch the remaining eight positions. Label the brackets **“24 useful rows”** and **“8 unused positions.”**

Align both grids at the top. The amber regions must have identical dimensions, making it immediately clear that the useful work stays the same. Use fine horizontal row divisions, with a stronger divider every eight rows. Do not label individual rows. Keep annotations outside the grids.

Shared footer: **“Same calculation. Fewer unused tile positions.”**

Small note: **“24-row input shown for illustration.”**

Make the contrast understandable at a glance and readable at blog width. Keep both backgrounds neutral. Avoid speedup numbers, arrows implying discarded data, or suggestions that smaller tiles are always faster.
