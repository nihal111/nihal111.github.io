# Catering kitchen illustrations

Kitchen illustrations stop before the embedding optimization section. Keep the technical diagrams throughout the article, alongside the prose, results tables, and timing charts. The unused kitchen prompt below is kept for reference.

## Embedding overview: share the packing work — unused

Editorial direction: use one illustration for the embedding section, centered on its clearest visual change: one GPU handling embeddings becomes four. Keep lower precision, batch size, compilation, token balancing, and output ordering in the surrounding explanation and results. This figure illustrates distribution; it does not attribute the combined embedding speedup to distribution alone. Replaces the scale analogy and the crowded three-panel concept.

Prompt:

Create a two-panel illustration of a catering kitchen, matching the supplied references: warm cream background, crisp dark outlines, subtle texture, neutral equipment, colorful food, and large readable labels. Wide landscape composition, with identical camera angle and scale in both panels.

The food has already been cooked. The remaining job is to pack and label it. Show the same four kitchen workstations in both panels, arranged in a simple two-by-two layout and numbered 1–4. These are the kitchen's existing stations, now available for finishing work.

**Left panel — “One station does all the packing”**

At Station 1, one worker packs a prepared meal into a takeaway box and applies a label. A long, clearly visible line of prepared meals waits beside that station. Add the short label **“Waiting to be packed.”**

Stations 2, 3, and 4 have clear counters and workers waiting with empty hands. Their cooking is finished, but none has been assigned any packing. Keep these stations large enough that their unused capacity is immediately obvious.

**Right panel — “All four share the packing”**

Repeat the same four stations and workers. Each now has takeaway boxes and a label dispenser, and each worker is packing a prepared meal. Divide the same meal workload among them, with short lines beside each counter instead of one long line at Station 1.

Use twelve prepared meals as a representative workload: on the left, one is being packed and eleven wait; on the right, four are being packed and eight wait, two beside each station. Show these quantities visually without adding counting labels. Keep the food portions and box sizes identical across panels.

All meals are already cooked in both scenes. Make packing unmistakable through open takeaway boxes, lids, and workers applying labels. The right panel uses the same four people and workstations; the change is that all four participate in packing.

Shared footer: **“Same kitchen. Share the packing.”**

Keep the picture readable at blog width. Use only the panel headings, station numbers, waiting label, and footer. No GPU terminology, precision settings, scales, recipe cards, workflow arrows, speedup numbers, extra stations, or green background tint.

Suggested caption outside the image: **Packing represents embedding. GPU 0 originally handled every chunk; the final distribution change shared that work across all four GPUs. Lower precision, smaller batches, and compilation were separate changes described below.**

## Send regions to a GPU with a free slot — image supplied

Source: supplied image `codex-clipboard-upffkz.png`.
Blog asset: `img/inference/available-gpu-slot.webp` (3840 × 1980).

Prompt:

Create a two-panel kitchen illustration matching the supplied references: warm cream background, crisp dark outlines, subtle texture, neutral equipment, and colorful food. Large readable labels, generous spacing, landscape format.

Show two cooking stations in each panel, labeled **“GPU 0”** and **“GPU 1.”** These are two of the pipeline’s four GPUs. Each station has four broad heating zones with room for two small pans per zone: at most eight components cooking per station. Keep the equipment, scale, and existing pans identical across panels.

The focus is one new food component, representing one OCR region. Give it a distinctive amber tag labeled **“A.”**

**Left panel — “Assign in turn”**

GPU 0 has eight pans cooking, filling all eight positions. One is a slow stew with a small clock symbol. Label the station **“8 of 8 occupied.”**

GPU 1 has six pans cooking and two empty positions. Label it **“6 of 8 occupied.”** Make the empty positions easy to see with subtle dashed pan outlines.

A small dispatch ticket reads **“Next: GPU 0.”** An arrow leads from it to component A, waiting in an uncooked bowl beside GPU 0. This component has already been assigned to the full station.

Add one callout: **“A waits here.”**

**Right panel — “Choose a free slot”**

Repeat the same starting workload. GPU 0 still has the same eight pans cooking, including the slow stew.

GPU 1 keeps its original six pans. Component A now cooks in a seventh pan, occupying one of the previously empty positions. Preserve its amber tag and food color. One position remains empty.

Draw one clear arrow from a small dispatch ticket labeled **“Next component: A”** to A’s new pan on GPU 1. Label the stations **“8 of 8 occupied”** and **“7 of 8 occupied.”**

Add the callout: **“Room here. Start A.”**

Shared footer: **“Two of four GPUs shown. Limit: eight regions per GPU.”**

Keep every already-cooking pan in its original place. Show the same new component being assigned differently, without moving existing work between stations. Both GPUs are working in both panels. Keep waiting bowls distinct from cooking pans, with steam only above the pans. No added equipment, tangled arrows, speed claims, or green background tint.

## Tune concurrent regions per GPU: 4 → 8 — image supplied

Source: supplied image `codex-clipboard-k9YpZH.png`.
Blog asset: `img/inference/eight-concurrent-regions.webp` (3840 × 2080).

Prompt:

Create a two-panel kitchen illustration matching the supplied references: warm cream background, crisp dark outlines, subtle texture, neutral equipment, and colorful food. Large readable labels, generous spacing, landscape format.

Show a close-up of one cooking station representing one GPU. Use a broad flat-top cooking surface with four marked heating zones, large enough for two small pans per zone. Repeat the exact same station, surface dimensions, heating zones, and pan sizes in both panels. The surface and its heat are shared by all active pans.

There are eight food components in total, labeled 1–8 using small numbered tags. Keep their identities and colors consistent between panels.

**Left panel — “4 at once”**

Place four pans on the cooking surface, one per heating zone. Components 1–4 are cooking, with gentle steam. Components 5–8 wait in bowls on the adjacent counter.

A small setting card reads **“Active limit: 4.”** Label the two groups **“4 cooking”** and **“4 waiting.”**

**Right panel — “8 at once”**

Repeat the identical station. All eight components now cook in eight small pans, two sharing each heating zone. Keep the same surface area and heating equipment. The waiting counter is empty.

The setting card now reads **“Active limit: 8.”** Label the groups **“8 cooking”** and **“0 waiting.”**

Make the changed setting card and the extra pans on the existing surface easy to spot. Both panels should feel calm and organized.

Use one shared footer: **“Same GPU. More regions in progress.”** Beneath it, in smaller type: **“One of four stations shown. Eight was fastest; sixteen was slower.”**

The illustration represents active requests sharing a GPU’s resources. Keep the hardware and heat supply identical; avoid extra burners, larger flames, extra stations, or claims of doubled speed. Warm neutral background in both panels, with no green tint or decorative clutter.

## Feed page workers from a shared queue — image supplied

Source: supplied image `codex-clipboard-ztaL2B.png`.
Blog asset: `img/inference/shared-page-queue.webp` (3840 × 2740).

Prompt:

Create a two-panel kitchen illustration matching the supplied references: warm cream background, crisp dark outlines, subtle texture, neutral equipment, and colorful food. Large readable labels, generous spacing, landscape format.

One catering order represents a PDF, dishes represent its pages, and four coordinators represent four page workers. Show a small shared introduction at the top: an order slip with five dish thumbnails, labeled **“One order · Five dishes.”** Number the dishes 1–5 consistently throughout.

Make the coordinators and their dish tickets the focus. Each coordinator has a prep-and-assembly desk, separate from the cooking stations. In both panels, a smaller background area contains the same four GPU cooking stations, each with four burners. Components from several dishes are already being cooked across those stations.

**Left panel — “Separate to-do lists”**

Show four coordinators labeled **“Worker 0”** through **“Worker 3.”** Each has a personal ticket rail:

- Worker 0 is still coordinating a complicated dish 1. The ticket for dish 5 waits behind it on the same rail.
- Worker 1 has finished dish 2. Its completed plate sits on the serving counter, and the coordinator has an empty ticket rail. Label this desk **“Free.”**
- Workers 2 and 3 are still coordinating dishes 3 and 4.

Make dish 5’s waiting ticket easy to spot with a bright amber border. Add one short callout: **“Dish 5 waits for Worker 0.”**

**Right panel — “One shared to-do list”**

Repeat the same coordinators, desks, dishes, and cooking stations. Workers 0, 2, and 3 continue their existing dishes. Dish 2 remains finished on the serving counter.

Place a shared ticket rail above the coordinators, labeled **“Next dish.”** Show Worker 1 taking the same amber-bordered dish 5 ticket from this rail and beginning its preparation. Use one clear arrow from the shared rail to Worker 1. Add the callout: **“Finished? Take the next dish.”**

Keep the cooking stations visually separate from the coordinators’ desks. All four stations serve multiple dishes in both panels; avoid pairing a coordinator exclusively with one stove. Keep dishes already underway with their original coordinators. The visible change is who receives the next unstarted dish.

Add a small key: **“Order = PDF · Dish = page · Coordinator = page worker · Cooking station = GPU.”**

Keep both panels equally bright and neutral. Avoid tangled arrows, decorative clutter, extra explanatory captions, or a green tint on the right.

## Queue more regions: 16 → 64 — image supplied

Source: `~/Downloads/queue-up-to-64.png`
Blog asset: `img/inference/queue-up-to-64.webp` (3840 × 3000).

Prompt:

Create a two-panel kitchen illustration for a technical blog, matching the supplied references: warm cream background, crisp dark outlines, subtle texture, neutral equipment, and colorful food. Use large, readable labels and equal visual emphasis on both panels. Landscape format.

The analogy: one complicated dish is one PDF page; its components are OCR regions; the coordinator is the page worker; four cooking stations are four GPUs. Each station has exactly four burners. Both panels show the same dish, coordinator, and equipment.

At the top, show a dish ticket labeled **“One page · 52 components.”** Use numbered tickets and a few representative bowls to suggest the workload; do not draw 52 tiny ingredients.

**Left panel — “16 at a time, then wait”**

Arrange four stations in a two-by-two grid. Show a moment when 15 of the first 16 components have finished. A single slow stew is still simmering on one burner, labeled **“Slow table.”** The other 15 burners are empty. A completed-food counter labeled **“15 finished”** makes it clear that all four stations have already been working.

Beside the coordinator, show a stack of component tickets and waiting bowls labeled **“36 still held back.”** The coordinator watches the slow pot and holds the next tickets rather than handing them out. Add one short callout: **“The next group waits for this pot.”**

**Right panel — “Queue up to 64”**

Repeat the same four stations, with the same slow stew still simmering in the same position. Keep the counter labeled **“15 finished.”** The coordinator has released all 52 component tickets, since the whole page fits within the larger window.

The other burners now have fresh components cooking. Show short queues of waiting bowls beside each station, with small arrows from those bowls toward the burners. Label the cooking area **“16 cooking”** and the waiting bowls collectively **“21 queued.”** Add the callout: **“A free burner takes the next component.”**

Place one shared footer beneath both panels: **“Same four stations. Same four burners each. More work ready to cook.”**

Keep cooking pots, queued bowls, and tickets held by the coordinator visually distinct. The number 64 describes how much work can be submitted, not how many components cook at once. Never add burners or stations. Keep separate waiting queues beside the stations; this image explains releasing more work ahead of time, not changing which station receives it. No green background tint, decorative clutter, or extra text.

## Overview — image supplied

Source: image supplied in the conversation.
Blog asset: `img/inference/catering-analogy.webp`

Prompt:

Create a single illustrated analogy chart explaining a document-processing pipeline through a catering kitchen. Use six equally sized panels in a three-column, two-row grid. Each panel must show the technical term as a bold heading, its kitchen counterpart directly beneath it, and a simple illustration of that counterpart. Include the labels in the image itself.

Top row, left to right:

1. **PDF / A catering order.** Illustrate one order slip listing three dishes with small food thumbnails.
2. **Pages / Dishes in the order.** Illustrate those same three dishes on separate plates.
3. **Regions / Components of each dish.** Illustrate one of those dishes separated into rice, vegetables, and sauce, each in its own small bowl.

Bottom row, left to right:

4. **Page workers / Coordinators.** Illustrate coordinators consulting a recipe to identify the components and assembling them into a finished dish. Include the short caption: "Identify components and assemble dishes."
5. **GPUs / Four cooking stations.** Illustrate exactly four distinct stations, each equipped to prepare several components at once.
6. **Embeddings / Packing and labeling.** Illustrate prepared food being packed into takeaway containers and labeled at a finishing counter.

Match the supplied reference image: warm cream background, crisp dark outlines, subtle texture, neutral kitchen equipment, and colorful food. Repeat the same dishes and ingredient colors across panels. Use large, legible sans-serif labels, generous spacing, and minimal decorative detail. Keep each panel self-contained, with no connecting workflow arrows. Wide 16:9 format.

## Identifying the bottlenecks — image supplied

Source: image supplied in the conversation.
Blog asset: `img/inference/kitchen-bottleneck.webp`

Prompt:

Create a gameplay-style image inspired by Overcooked: a colorful, chaotic kitchen seen from the game's elevated three-quarter perspective, with chunky 3D scenery and small cartoon chefs.

A stove has caught fire. Pots are boiling over, chopped ingredients and dirty plates cover the counters, and chefs are scrambling around each other. One chef is trying to put out the fire while another carries a plate toward an already crowded serving counter.

Across the top, show a long queue of order tickets with simple food icons. Several tickets are almost out of time, with red timers. The orders keep coming while the kitchen falls further behind.

Make the main bottleneck immediately visible: the cooking area is overwhelmed, with prepared ingredients waiting beside it and empty plates waiting at the serving counter. Keep the scene readable despite the chaos.

Playful, frantic, and a little ridiculous. Bright game colors, warm firelight, and expressive poses. Landscape 16:9. No blog headings, technical labels, logos, or watermark.

## Several regions per GPU — image supplied

Source: `~/Downloads/concurrent-kitchen.png`
Blog asset: `img/inference/concurrent-kitchen.webp`

Original prompt:

Create a clean editorial illustration for a technical blog, using a catering kitchen to explain how one station can handle several tasks concurrently.

**Composition:** Two equal panels side by side, showing the exact same cooking station from the same slightly elevated angle. Each station has four burners. Keep the equipment, scale, background, and lighting identical.

**Left panel:** Only one burner is in use, with tomato sauce simmering in a saucepan. The other three burners are empty and switched off. Three bowls containing rice, carrots, and broccoli sit on the adjacent counter, waiting to be cooked. Make the unused capacity obvious.

**Right panel:** All four burners are in use simultaneously: the same tomato sauce, a pot of rice, a pan of carrots, and a pot of broccoli. Gentle steam makes it clear that all four components are being prepared at once. Use exactly the same equipment capacity as the left panel.

**Style:** Polished, restrained illustration with crisp outlines, subtle texture, and a warm off-white background. Neutral countertops, with distinct red, cream, orange, and green food colors. Both panels should feel equally bright and neutral.

Wide landscape format, approximately 16:9. No people, text, labels, arrows, numbers, logos, or decorative clutter. Keep the scene simple enough to understand at a glance.

## Share regions across GPUs while keeping batching — image supplied

Source: image supplied in the conversation.
Blog asset: `img/inference/shared-kitchen-stations.webp`

The replacement illustration shows one catering order with four dishes and all four stations cooking in both panels. Before, each dish belongs to one station; after, its components can be distributed across all four. Supplied as `codex-clipboard-VDdKt8.png` (3840 × 2880).

Replacement prompt:

Create a two-panel editorial kitchen illustration for a technical blog. Show how a catering order is divided among four cooking stations before and after changing the assignment of work.

The visual hierarchy must be explicit: **one catering order (PDF) contains four dishes (pages), and each dish contains several components (regions). Each cooking station represents one GPU.** Both panels show the same order, the same dishes, and exactly four identical cooking stations, each with four burners.

At the top of EACH panel, show an order ticket labeled “One catering order / One PDF,” with four illustrated dishes beneath it. Label them “Dish A / Page A,” “Dish B / Page B,” “Dish C / Page C,” and “Dish D / Page D.” A is a complicated platter with many components; B, C, and D are simpler dishes with fewer components. Use blue, amber, purple, and teal rims or labels to identify these four dishes. Keep these identifiers consistent throughout. Food should retain its natural colors.

**Left panel — “Assign whole dishes to stations”**
Arrange four stations in a two-by-two grid, labeled GPU 0 through GPU 3. ALL FOUR stations are cooking. Station 0 prepares only components of dish A, station 1 only B, station 2 only C, and station 3 only D. Match each pan and waiting bowl to its dish using a small colored letter tag. Four pans can cook together at each station. Show a long backlog of dish A's components beside station 0, with much less work waiting at the other stations. Use simple arrows to connect each dish to its assigned station. The uneven workload should be clear without leaving three stations unused.

**Right panel — “Share components across stations”**
Repeat the identical four stations and dishes. Each station now receives a mix of components from dishes A, B, C, and D, with matching colored letter tags. Spread dish A's many components across all four stations rather than leaving them at one. Show short, more evenly distributed waiting queues and several pans cooking at every station. A labeled intermediate strip, “Components from all four dishes,” can connect the dishes to the stations without a tangled web of arrows. Show the assignment of components before cooking, not chefs moving already-cooking pans between stations.

Add a small key: “Order = PDF · Dish = page · Component = region · Station = GPU.”

Match the existing illustrations: warm cream background, crisp dark outlines, subtle texture, neutral equipment, and colorful food. Large readable labels, generous spacing, and equal visual emphasis on both panels. No green tint on the right panel. Wide landscape format. The main takeaway should be visible at a glance: the same four stations were already working, but sharing components prevents one complicated dish from leaving one station with all the backlog.

Original prompt:

Create a two-panel kitchen illustration explaining how four cooking stations can share the preparation of one complicated dish.

Both panels contain the same four stations, arranged in a two-by-two group. Every station has four burners. Keep the equipment, perspective, and scale identical.

**Left panel — “One station handles the dish”**
One station is cooking four components simultaneously. Twelve more components wait in preparation bowls beside it. The other three stations have empty burners. All sixteen components belong to the same dish.

**Right panel — “All four stations help”**
Distribute those same sixteen components across all four stations. Each station now cooks four components simultaneously. The waiting bowls are empty. Keep the food colors consistent between panels so it is clear that the same work has been redistributed.

Match the reference’s warm cream background, crisp outlines, subtle texture, and colorful ingredients. Make the active burners and waiting components easy to distinguish. Include the two panel headings in large, readable text. Landscape format. No additional stations, chefs, or decorative clutter.
